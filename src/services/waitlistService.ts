import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type { LaunchSignup, WaitlistSource } from '../types/site';
import {
  normalizeWaitlistEmail,
  WAITLIST_LIMITS,
  WAITLIST_SOURCES,
} from '../utils/waitlistValidation';

const LAUNCH_SIGNUPS_COLLECTION = 'launch_signups';

function toIsoString(value: unknown, fallback: string): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string') {
    return value;
  }
  return fallback;
}

export async function submitLaunchSignup(record: LaunchSignup): Promise<void> {
  const path = `${LAUNCH_SIGNUPS_COLLECTION}/${record.id}`;
  const safeSource: WaitlistSource = WAITLIST_SOURCES.includes(record.source)
    ? record.source
    : 'contact_page';

  try {
    await setDoc(doc(db, LAUNCH_SIGNUPS_COLLECTION, record.id), {
      email: normalizeWaitlistEmail(record.email).slice(0, WAITLIST_LIMITS.emailMax),
      source: safeSource,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchLaunchSignups(maxItems = 200): Promise<LaunchSignup[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  try {
    const q = query(
      collection(db, LAUNCH_SIGNUPS_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(maxItems)
    );
    const snapshot = await getDocs(q);
    const nowIso = new Date().toISOString();
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      const rawSource = String(data.source ?? 'contact_page') as WaitlistSource;
      return {
        id: docSnap.id,
        email: normalizeWaitlistEmail(String(data.email ?? '')),
        source: WAITLIST_SOURCES.includes(rawSource) ? rawSource : 'contact_page',
        createdAt: toIsoString(data.createdAt, nowIso),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, LAUNCH_SIGNUPS_COLLECTION);
  }
}

export async function deleteLaunchSignup(signupId: string): Promise<void> {
  const path = `${LAUNCH_SIGNUPS_COLLECTION}/${signupId}`;
  try {
    await deleteDoc(doc(db, LAUNCH_SIGNUPS_COLLECTION, signupId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
