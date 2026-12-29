import type { LaunchSignup, WaitlistSource } from '../types/site';
import { EMAIL_PATTERN } from './inquiryValidation';

// Re-export so callers and tests share one canonical regex with firestore.rules.
export { EMAIL_PATTERN };

// Synchronized verbatim with firebase-blueprint.json and firestore.rules.
export const WAITLIST_LIMITS = {
  emailMin: 5,
  emailMax: 160,
} as const;

export const WAITLIST_SOURCES: readonly WaitlistSource[] = [
  'contact_page',
  'cta_banner',
] as const;

export const WAITLIST_SOURCE_LABELS: Record<WaitlistSource, string> = {
  contact_page: 'Contact Page',
  cta_banner: 'Bottom CTA Banner',
};

export const WAITLIST_STORAGE_KEY = 'hlv_launch_notify_email_v1';
export const WAITLIST_UPDATED_EVENT = 'hlv:waitlist-email-updated';

export function normalizeWaitlistEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function validateWaitlistEmail(raw: string): string | null {
  const email = normalizeWaitlistEmail(raw);
  if (!email) {
    return 'Please enter your email address.';
  }
  if (
    email.length < WAITLIST_LIMITS.emailMin ||
    email.length > WAITLIST_LIMITS.emailMax ||
    !EMAIL_PATTERN.test(email)
  ) {
    return 'Please enter a valid email address (e.g. name@brokerage.com).';
  }
  return null;
}

export function createWaitlistRecord(
  rawEmail: string,
  source: WaitlistSource,
  now: Date = new Date()
): LaunchSignup {
  const safeSource: WaitlistSource = WAITLIST_SOURCES.includes(source)
    ? source
    : 'contact_page';
  const email = normalizeWaitlistEmail(rawEmail).slice(0, WAITLIST_LIMITS.emailMax);
  const rand = Math.random().toString(36).slice(2, 10);
  return {
    id: `wl_${now.getTime()}_${rand}`,
    email,
    source: safeSource,
    createdAt: now.toISOString(),
  };
}

export function dedupeWaitlistEmails(rows: LaunchSignup[]): string[] {
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const row of rows) {
    const normalized = normalizeWaitlistEmail(row.email);
    if (normalized && !seen.has(normalized)) {
      seen.add(normalized);
      unique.push(normalized);
    }
  }
  return unique;
}

function escapeCsvCell(value: string): string {
  // Prefix formula characters so exported CSVs open safely in spreadsheet tools.
  const neutralized = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function formatWaitlistCsv(rows: LaunchSignup[]): string {
  const header = ['Email', 'Source', 'Signed Up At'].map(escapeCsvCell).join(',');
  const lines = rows.map((row) =>
    [
      normalizeWaitlistEmail(row.email),
      WAITLIST_SOURCE_LABELS[row.source] ?? row.source,
      row.createdAt,
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  return [header, ...lines].join('\r\n');
}

export function loadSavedWaitlistEmail(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(WAITLIST_STORAGE_KEY);
    if (!value) return null;
    const normalized = normalizeWaitlistEmail(value);
    return validateWaitlistEmail(normalized) ? null : normalized;
  } catch {
    return null;
  }
}

export function saveWaitlistEmailLocally(email: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (email) {
      const normalized = normalizeWaitlistEmail(email);
      window.localStorage.setItem(WAITLIST_STORAGE_KEY, normalized);
      window.dispatchEvent(
        new CustomEvent(WAITLIST_UPDATED_EVENT, { detail: normalized })
      );
    } else {
      window.localStorage.removeItem(WAITLIST_STORAGE_KEY);
      window.dispatchEvent(new CustomEvent(WAITLIST_UPDATED_EVENT, { detail: null }));
    }
  } catch {
    // Ignore storage quota or privacy-mode errors.
  }
}
