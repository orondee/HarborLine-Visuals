import type {
  InquiryFormData,
  InquirySubmission,
  InquiryValidationErrors,
} from '../types/site';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const STORAGE_KEY = 'harborline_visuals_inquiries_v1';

export function validateInquiry(data: InquiryFormData): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  const trimmedName = data.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@agency.com).';
  }

  if (!data.projectType.trim()) {
    errors.projectType = 'Please select a type of project.';
  }

  const trimmedDesc = data.projectDescription.trim();
  if (!trimmedDesc) {
    errors.projectDescription = 'Please share a brief overview of your project.';
  } else if (trimmedDesc.length < 12) {
    errors.projectDescription = 'Please provide at least a short sentence describing your footage or goals.';
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function createInquiryRecord(
  data: InquiryFormData,
  now: Date = new Date()
): InquirySubmission {
  const year = now.getFullYear();
  const suffix = String(Math.floor(1000 + (now.getTime() % 9000)));
  return {
    id: `inq_${now.getTime()}_${suffix}`,
    referenceCode: `HLV-${year}-${suffix}`,
    submittedAt: now.toISOString(),
    fullName: data.fullName.trim(),
    email: data.email.trim(),
    companyName: data.companyName.trim(),
    projectType: data.projectType.trim(),
    projectDescription: data.projectDescription.trim(),
    additionalInfo: data.additionalInfo.trim(),
  };
}

export function loadStoredInquiries(): InquirySubmission[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredInquiry(record: InquirySubmission): InquirySubmission[] {
  const existing = loadStoredInquiries();
  const updated = [record, ...existing].slice(0, 10);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues in private browsing contexts.
    }
  }
  return updated;
}
