import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  STUDIO_ADMIN_EMAIL,
} from '../firebase';
import type {
  InquiryAttachmentMeta,
  InquiryStatus,
  InquirySubmission,
} from '../types/site';
import { INQUIRY_LIMITS, MAX_ATTACHMENTS } from '../utils/inquiryValidation';

const INQUIRIES_COLLECTION = 'inquiries';
const ADMINS_COLLECTION = 'admins';

function toIsoString(value: unknown, fallback: string): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (typeof value === 'string') {
    return value;
  }
  return fallback;
}

export async function checkIsStudioAdmin(): Promise<boolean> {
  const user = auth.currentUser;
  if (!user) return false;
  if (user.email === STUDIO_ADMIN_EMAIL && user.emailVerified) {
    return true;
  }
  const path = `${ADMINS_COLLECTION}/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, ADMINS_COLLECTION, user.uid));
    return snap.exists();
  } catch (error) {
    // Expected permission denial or absence means user is not an admin.
    console.warn('Admin verification returned no access:', path, error);
    return false;
  }
}

export async function submitInquiryToCloud(record: InquirySubmission): Promise<void> {
  const path = `${INQUIRIES_COLLECTION}/${record.id}`;
  const safeAttachments: InquiryAttachmentMeta[] = (record.attachments ?? []).slice(
    0,
    MAX_ATTACHMENTS
  );

  try {
    await setDoc(doc(db, INQUIRIES_COLLECTION, record.id), {
      referenceCode: record.referenceCode,
      fullName: record.fullName,
      email: record.email,
      companyName: record.companyName || '',
      propertyAddress: record.propertyAddress || '',
      projectType: record.projectType,
      footageLink: record.footageLink || '',
      projectDescription: record.projectDescription,
      additionalInfo: record.additionalInfo || '',
      attachments: safeAttachments,
      status: 'new',
      studioNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAllInquiries(maxItems = 100): Promise<InquirySubmission[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) return [];
  try {
    const q = query(
      collection(db, INQUIRIES_COLLECTION),
      orderBy('createdAt', 'desc'),
      limit(maxItems)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      const nowIso = new Date().toISOString();
      return {
        id: docSnap.id,
        referenceCode: String(data.referenceCode ?? ''),
        fullName: String(data.fullName ?? ''),
        email: String(data.email ?? ''),
        companyName: String(data.companyName ?? ''),
        propertyAddress: String(data.propertyAddress ?? ''),
        projectType: String(data.projectType ?? ''),
        footageLink: String(data.footageLink ?? ''),
        projectDescription: String(data.projectDescription ?? ''),
        additionalInfo: String(data.additionalInfo ?? ''),
        attachments: Array.isArray(data.attachments)
          ? (data.attachments as InquiryAttachmentMeta[])
          : [],
        status: (data.status as InquiryStatus) ?? 'new',
        studioNotes: String(data.studioNotes ?? ''),
        submittedAt: toIsoString(data.createdAt, nowIso),
        updatedAt: toIsoString(data.updatedAt, nowIso),
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, INQUIRIES_COLLECTION);
  }
}

export async function updateInquiryStatusAndNotes(
  inquiryId: string,
  status: InquiryStatus,
  studioNotes: string
): Promise<void> {
  const path = `${INQUIRIES_COLLECTION}/${inquiryId}`;
  try {
    await updateDoc(doc(db, INQUIRIES_COLLECTION, inquiryId), {
      status,
      studioNotes: studioNotes.trim().slice(0, INQUIRY_LIMITS.studioNotesMax),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteInquiryFromCloud(inquiryId: string): Promise<void> {
  const path = `${INQUIRIES_COLLECTION}/${inquiryId}`;
  try {
    await deleteDoc(doc(db, INQUIRIES_COLLECTION, inquiryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
