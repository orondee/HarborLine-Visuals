import type {
  InquiryAttachmentMeta,
  InquiryFormData,
  InquiryMediaKind,
  InquiryStatus,
  InquirySubmission,
  InquiryValidationErrors,
} from '../types/site';

// Synchronized verbatim with firebase-blueprint.json and firestore.rules
export const INQUIRY_LIMITS = {
  referenceCodeMin: 13,
  referenceCodeMax: 20,
  fullNameMin: 2,
  fullNameMax: 120,
  emailMin: 5,
  emailMax: 160,
  companyNameMax: 140,
  propertyAddressMax: 200,
  projectTypeMin: 2,
  projectTypeMax: 120,
  footageLinkMax: 500,
  projectDescriptionMin: 12,
  projectDescriptionMax: 2500,
  additionalInfoMax: 1500,
  studioNotesMax: 2000,
  attachmentNameMax: 200,
} as const;

export const INQUIRY_STATUSES: readonly InquiryStatus[] = [
  'new',
  'in_review',
  'in_progress',
  'delivered',
  'archived',
] as const;

export const INQUIRY_STATUS_LABELS: Record<InquiryStatus, string> = {
  new: 'New',
  in_review: 'In Review',
  in_progress: 'In Progress',
  delivered: 'Delivered',
  archived: 'Archived',
};

export const REFERENCE_CODE_PATTERN = /^HLV-[0-9]{4}-[0-9]{4}$/;
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const OPTIONAL_URL_PATTERN = /^https?:\/\/[^\s]+$/;
const STORAGE_KEY = 'harborline_visuals_inquiries_v1';

export const MAX_ATTACHMENTS = 25;
export const MAX_IMAGE_SIZE_BYTES = 25 * 1024 * 1024;
export const MAX_VIDEO_SIZE_BYTES = 250 * 1024 * 1024;
export const ACCEPTED_MEDIA_INPUT =
  'image/*,video/*,.heic,.heif,.mov,.mp4,.webm,.m4v,.avi,.mkv';

const IMAGE_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.gif',
  '.heic',
  '.heif',
  '.avif',
  '.bmp',
  '.tif',
  '.tiff',
]);

const VIDEO_EXTENSIONS = new Set([
  '.mp4',
  '.mov',
  '.webm',
  '.m4v',
  '.avi',
  '.mkv',
  '.wmv',
  '.ogv',
]);

function getFileExtension(name: string): string {
  const dotIndex = name.lastIndexOf('.');
  if (dotIndex === -1) return '';
  return name.slice(dotIndex).toLowerCase();
}

export function classifyMediaFile(file: {
  name: string;
  type: string;
}): InquiryMediaKind | null {
  const mime = (file.type || '').toLowerCase().trim();
  if (mime.startsWith('image/')) return 'image';
  if (mime.startsWith('video/')) return 'video';

  const ext = getFileExtension(file.name);
  if (IMAGE_EXTENSIONS.has(ext)) return 'image';
  if (VIDEO_EXTENSIONS.has(ext)) return 'video';
  return null;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb < 10 ? kb.toFixed(1) : Math.round(kb)} KB`;
  const mb = kb / 1024;
  if (mb < 1024) return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`;
  const gb = mb / 1024;
  return `${gb.toFixed(2)} GB`;
}

export function validateMediaFiles(
  incoming: Array<{ name: string; type: string; size: number }>,
  existingCount: number
): { acceptedIndices: number[]; errors: string[] } {
  const acceptedIndices: number[] = [];
  const errors: string[] = [];
  let remainingSlots = Math.max(0, MAX_ATTACHMENTS - existingCount);

  if (incoming.length > 0 && remainingSlots === 0) {
    return {
      acceptedIndices,
      errors: [`You can attach up to ${MAX_ATTACHMENTS} files per inquiry.`],
    };
  }

  incoming.forEach((file, index) => {
    const kind = classifyMediaFile(file);
    if (!kind) {
      errors.push(`"${file.name}" is not a supported photo or video format.`);
      return;
    }

    const maxBytes = kind === 'image' ? MAX_IMAGE_SIZE_BYTES : MAX_VIDEO_SIZE_BYTES;
    if (file.size > maxBytes) {
      const limitLabel = kind === 'image' ? '25 MB' : '250 MB';
      errors.push(
        `"${file.name}" exceeds the ${limitLabel} ${kind === 'image' ? 'photo' : 'video'} limit.`
      );
      return;
    }

    if (remainingSlots <= 0) {
      if (!errors.some((msg) => msg.includes(`up to ${MAX_ATTACHMENTS}`))) {
        errors.push(
          `You can attach up to ${MAX_ATTACHMENTS} files per inquiry. Extra files were skipped.`
        );
      }
      return;
    }

    acceptedIndices.push(index);
    remainingSlots -= 1;
  });

  return { acceptedIndices, errors };
}

export function toAttachmentMeta(
  file: { name: string; type: string; size: number },
  id: string
): InquiryAttachmentMeta {
  const kind = classifyMediaFile(file) ?? 'image';
  const safeName = file.name.trim().slice(0, INQUIRY_LIMITS.attachmentNameMax) || 'file';
  return {
    id: id.slice(0, 128),
    name: safeName,
    sizeBytes: Math.min(Math.max(0, Math.round(file.size)), MAX_VIDEO_SIZE_BYTES),
    mimeType: (file.type || (kind === 'image' ? 'image/*' : 'video/*')).slice(0, 120),
    kind,
  };
}

export function validateInquiry(data: InquiryFormData): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  const trimmedName = data.fullName.trim();
  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < INQUIRY_LIMITS.fullNameMin) {
    errors.fullName = 'Name must be at least 2 characters.';
  } else if (trimmedName.length > INQUIRY_LIMITS.fullNameMax) {
    errors.fullName = `Name must be ${INQUIRY_LIMITS.fullNameMax} characters or fewer.`;
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (
    trimmedEmail.length < INQUIRY_LIMITS.emailMin ||
    trimmedEmail.length > INQUIRY_LIMITS.emailMax ||
    !EMAIL_PATTERN.test(trimmedEmail)
  ) {
    errors.email = 'Please enter a valid email address (e.g. name@agency.com).';
  }

  const trimmedAddress = data.propertyAddress.trim();
  if (trimmedAddress.length > INQUIRY_LIMITS.propertyAddressMax) {
    errors.propertyAddress = `Property address must be ${INQUIRY_LIMITS.propertyAddressMax} characters or fewer.`;
  }

  const trimmedType = data.projectType.trim();
  if (!trimmedType) {
    errors.projectType = 'Please select a type of project.';
  } else if (trimmedType.length > INQUIRY_LIMITS.projectTypeMax) {
    errors.projectType = 'Please choose a valid project type.';
  }

  const trimmedLink = data.footageLink.trim();
  if (trimmedLink) {
    if (trimmedLink.length > INQUIRY_LIMITS.footageLinkMax) {
      errors.footageLink = `Link must be ${INQUIRY_LIMITS.footageLinkMax} characters or fewer.`;
    } else if (!OPTIONAL_URL_PATTERN.test(trimmedLink)) {
      errors.footageLink =
        'Please enter a valid web link starting with https:// (e.g. iCloud, Google Drive, or Dropbox).';
    }
  }

  const trimmedDesc = data.projectDescription.trim();
  if (!trimmedDesc) {
    errors.projectDescription = 'Please share a brief overview of your project.';
  } else if (trimmedDesc.length < INQUIRY_LIMITS.projectDescriptionMin) {
    errors.projectDescription =
      'Please provide at least a short sentence describing your photos, footage, or goals.';
  } else if (trimmedDesc.length > INQUIRY_LIMITS.projectDescriptionMax) {
    errors.projectDescription = `Project description must be ${INQUIRY_LIMITS.projectDescriptionMax} characters or fewer.`;
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function createInquiryRecord(
  data: InquiryFormData,
  now: Date = new Date(),
  attachments: InquiryAttachmentMeta[] = []
): InquirySubmission {
  const year = now.getFullYear();
  const suffix = String(Math.floor(1000 + (now.getTime() % 9000)));
  return {
    id: `inq_${now.getTime()}_${suffix}`,
    referenceCode: `HLV-${year}-${suffix}`,
    submittedAt: now.toISOString(),
    updatedAt: now.toISOString(),
    fullName: data.fullName.trim().slice(0, INQUIRY_LIMITS.fullNameMax),
    email: data.email.trim().slice(0, INQUIRY_LIMITS.emailMax),
    companyName: data.companyName.trim().slice(0, INQUIRY_LIMITS.companyNameMax),
    propertyAddress: data.propertyAddress.trim().slice(0, INQUIRY_LIMITS.propertyAddressMax),
    projectType: data.projectType.trim().slice(0, INQUIRY_LIMITS.projectTypeMax),
    footageLink: data.footageLink.trim().slice(0, INQUIRY_LIMITS.footageLinkMax),
    projectDescription: data.projectDescription
      .trim()
      .slice(0, INQUIRY_LIMITS.projectDescriptionMax),
    additionalInfo: data.additionalInfo.trim().slice(0, INQUIRY_LIMITS.additionalInfoMax),
    attachments: attachments.slice(0, MAX_ATTACHMENTS),
    status: 'new',
    studioNotes: '',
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

export function clearStoredInquiries(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors in restricted browsing contexts.
  }
}
