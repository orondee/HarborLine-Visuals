export type PageRoute =
  | 'home'
  | 'services'
  | 'portfolio'
  | 'pricing'
  | 'about'
  | 'contact'
  | 'inbox';

export type PortfolioCategory =
  | 'All'
  | 'Luxury Walkthroughs'
  | 'Modern Residential'
  | 'Waterfront'
  | 'Commercial'
  | 'Short-Form Ads';

export interface ReelChapter {
  id: string;
  label: string;
  startSec: number;
  image: string;
  cameraNote: string;
  motionVariant: 'zoom' | 'pan' | 'pull';
}

export interface PortfolioProject {
  id: string;
  title: string;
  location: string;
  category: Exclude<PortfolioCategory, 'All'>;
  durationSec: number;
  aspectRatio: '16:9' | '9:16';
  deliverable: string;
  clientType: string;
  summary: string;
  editingHighlights: string[];
  thumbnail: string;
  /**
   * Optional direct video URL (.mp4, .webm, or hosted stream).
   * When provided, the VideoPlayerModal renders native HTML5 video playback;
   * otherwise it plays the studio's interactive graded showreel sequence.
   */
  videoUrl?: string;
  chapters: ReelChapter[];
  featured?: boolean;
}

export interface ServicePreviewItem {
  id: string;
  index: string;
  title: string;
  projectTypeValue: string;
  shortDescription: string;
  features: string[];
  image: string;
  imageAlt: string;
}

export interface DetailedServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  idealFor: string;
  turnaroundNote: string;
  image: string;
  imageAlt: string;
  projectTypeValue: string;
}

export interface PackageDetail {
  title: string;
  priceLabel: string;
  savingsNote?: string;
  quantityLabel?: string;
  length: string;
  format: string;
  turnaround: string;
  summary: string;
  components: string[];
}

export interface InquiryFormData {
  fullName: string;
  email: string;
  companyName: string;
  propertyAddress: string;
  projectType: string;
  footageLink: string;
  projectDescription: string;
  additionalInfo: string;
}

export interface InquiryValidationErrors {
  fullName?: string;
  email?: string;
  propertyAddress?: string;
  projectType?: string;
  footageLink?: string;
  projectDescription?: string;
}

export type InquiryMediaKind = 'image' | 'video';

export type InquiryStatus = 'new' | 'in_review' | 'in_progress' | 'delivered' | 'archived';

export interface InquiryAttachmentMeta {
  id: string;
  name: string;
  sizeBytes: number;
  mimeType: string;
  kind: InquiryMediaKind;
}

export interface InquirySubmission extends InquiryFormData {
  id: string;
  referenceCode: string;
  submittedAt: string;
  updatedAt?: string;
  status?: InquiryStatus;
  studioNotes?: string;
  attachments?: InquiryAttachmentMeta[];
}

export type WaitlistSource = 'contact_page' | 'cta_banner';

export interface LaunchSignup {
  id: string;
  email: string;
  source: WaitlistSource;
  createdAt: string;
}

