import type { InquirySubmission } from '../types/site';

/**
 * Optional webhook endpoint (e.g., Formspree `https://formspree.io/f/yourFormId`)
 * used to send instant email alerts whenever a built-in Contact form inquiry is saved.
 * Configure via `VITE_INQUIRY_ALERT_ENDPOINT` in your environment variables.
 */
const DEFAULT_ALERT_ENDPOINT = 'https://formspree.io/f/xqpbjaoe';

const CONFIGURED_ALERT_ENDPOINT =
  (typeof import.meta !== 'undefined'
    ? String(import.meta.env?.VITE_INQUIRY_ALERT_ENDPOINT ?? '').trim()
    : '') || DEFAULT_ALERT_ENDPOINT;

export function getValidAlertEndpoint(raw = CONFIGURED_ALERT_ENDPOINT): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function buildInquiryAlertPayload(record: InquirySubmission) {
  const attachmentSummary =
    record.attachments && record.attachments.length > 0
      ? record.attachments
          .map((file) => `${file.name} (${file.kind}, ${Math.round(file.sizeBytes / 1024)} KB)`)
          .join(', ')
      : 'None';

  return {
    _subject: `New HarborLine Inquiry — ${record.projectType} (${record.referenceCode})`,
    _replyto: record.email,
    referenceCode: record.referenceCode,
    name: record.fullName,
    email: record.email,
    companyName: record.companyName || 'Not provided',
    propertyAddress: record.propertyAddress || 'Not provided',
    projectType: record.projectType,
    footageLink: record.footageLink || 'Not provided',
    projectDescription: record.projectDescription,
    additionalInfo: record.additionalInfo || 'None',
    attachments: attachmentSummary,
    submittedAt: record.submittedAt,
  };
}

/**
 * Best-effort email alert dispatched after the inquiry is persisted to Firestore.
 * Always resolves cleanly without throwing so a notification hiccup never blocks an order.
 */
export async function sendInquiryEmailAlert(
  record: InquirySubmission,
  options?: { endpoint?: string; fetchImpl?: typeof fetch }
): Promise<boolean> {
  const endpoint = getValidAlertEndpoint(options?.endpoint ?? CONFIGURED_ALERT_ENDPOINT);
  if (!endpoint) return false;

  const fetchFn = options?.fetchImpl ?? (typeof fetch === 'function' ? fetch : undefined);
  if (!fetchFn) return false;

  try {
    const response = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(buildInquiryAlertPayload(record)),
    });
    return response.ok;
  } catch {
    return false;
  }
}
