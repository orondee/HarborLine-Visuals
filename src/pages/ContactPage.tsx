import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  FileText,
  Film,
  Image as ImageIcon,
  Link2,
  Lock,
  Mail,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import { INQUIRIES_OPEN, LAUNCH_DATE_LABEL } from '../config/launch';
import {
  buildPaymentRequestMailto,
  getStripePaymentUrl,
  PAYMENT_METHODS_NOTE,
} from '../config/payments';
import { LOCAL_COMMUNITIES_TEXT, STUDIO_REGION } from '../data/location';
import { getPackageDetail, PROJECT_TYPE_OPTIONS } from '../data/services';
import { LaunchNotifyForm } from '../components/LaunchNotifyForm';
import { PackageSummaryCard } from '../components/PackageSummaryCard';
import { sendInquiryEmailAlert } from '../services/inquiryAlertService';
import { submitInquiryToCloud } from '../services/inquiryService';
import type {
  InquiryFormData,
  InquiryMediaKind,
  InquirySubmission,
  InquiryValidationErrors,
} from '../types/site';
import {
  ACCEPTED_MEDIA_INPUT,
  classifyMediaFile,
  clearStoredInquiries,
  createInquiryRecord,
  formatFileSize,
  hasValidationErrors,
  loadStoredInquiries,
  MAX_ATTACHMENTS,
  saveStoredInquiry,
  toAttachmentMeta,
  validateInquiry,
  validateMediaFiles,
} from '../utils/inquiryValidation';

interface SelectedMediaItem {
  id: string;
  file: File;
  kind: InquiryMediaKind;
  previewUrl: string;
}

interface ContactPageProps {
  preselectedProjectType?: string;
}

const STUDIO_EMAIL = 'harborlinevisuals@gmail.com';
const PROJECT_INTAKE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSc4tXLS4s2-OS0JuAkUfdBHUvprmSifxBKt9p1AWFngTD-t0Q/viewform?usp=sharing&ouid=104387144813766322547';

const TURNAROUND_OPTIONS = [
  {
    id: '24h',
    window: '24 Hours',
    tier: 'Rush Delivery',
    detail: 'Ideal for a single urgent short-form reel or quick listing teaser.',
  },
  {
    id: '48h',
    window: '48 Hours',
    tier: 'Standard Delivery',
    detail: 'Most listing reels, photo-to-video edits, and standard walkthroughs.',
  },
  {
    id: '72h',
    window: '72 Hours',
    tier: 'Full Production',
    detail: 'Longer property walkthroughs, multi-reel bundles, or day-to-night edits.',
  },
] as const;

export function ContactPage({ preselectedProjectType }: ContactPageProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    companyName: '',
    propertyAddress: '',
    projectType: preselectedProjectType || PROJECT_TYPE_OPTIONS[0],
    footageLink: '',
    projectDescription: '',
    additionalInfo: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<InquirySubmission | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<InquirySubmission[]>(() =>
    loadStoredInquiries()
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedTurnaround, setSelectedTurnaround] =
    useState<(typeof TURNAROUND_OPTIONS)[number]['id']>('48h');
  const [selectedMedia, setSelectedMedia] = useState<SelectedMediaItem[]>([]);
  const [mediaErrors, setMediaErrors] = useState<string[]>([]);
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const selectedMediaRef = useRef<SelectedMediaItem[]>([]);

  selectedMediaRef.current = selectedMedia;

  useEffect(() => {
    return () => {
      selectedMediaRef.current.forEach((item) => {
        URL.revokeObjectURL(item.previewUrl);
      });
    };
  }, []);

  // Sync preselected project type when user arrives from a Service card, Pricing card, or Video Player
  useEffect(() => {
    if (preselectedProjectType) {
      setFormData((prev) => ({
        ...prev,
        projectType: preselectedProjectType,
      }));
      setSubmittedRecord(null);
    }
  }, [preselectedProjectType]);

  const handleFieldChange = (field: keyof InquiryFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (field in errors) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof InquiryValidationErrors];
        return next;
      });
    }
  };

  const addIncomingFiles = (fileList: FileList | File[]) => {
    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    const { acceptedIndices, errors: nextErrors } = validateMediaFiles(
      incoming,
      selectedMedia.length
    );

    setMediaErrors(nextErrors);

    if (acceptedIndices.length > 0) {
      const additions: SelectedMediaItem[] = acceptedIndices.map((idx, offset) => {
        const file = incoming[idx];
        const kind = classifyMediaFile(file) ?? 'image';
        return {
          id: `media_${Date.now()}_${offset}_${Math.random().toString(36).slice(2, 7)}`,
          file,
          kind,
          previewUrl: URL.createObjectURL(file),
        };
      });
      setSelectedMedia((prev) => [...prev, ...additions]);
    }
  };

  const handleFileInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      addIncomingFiles(event.target.files);
    }
    event.target.value = '';
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDraggingOver(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      addIncomingFiles(event.dataTransfer.files);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isDraggingOver) {
      setIsDraggingOver(true);
    }
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setIsDraggingOver(false);
    }
  };

  const handleRemoveMedia = (id: string) => {
    setSelectedMedia((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) {
        URL.revokeObjectURL(target.previewUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
    setMediaErrors([]);
  };

  const handleClearAllMedia = () => {
    selectedMedia.forEach((item) => {
      URL.revokeObjectURL(item.previewUrl);
    });
    setSelectedMedia([]);
    setMediaErrors([]);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!INQUIRIES_OPEN) return;
    setSubmitError(null);
    const validationErrors = validateInquiry(formData);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const attachmentMeta = selectedMedia.map((item) =>
      toAttachmentMeta(item.file, item.id)
    );
    const record = createInquiryRecord(formData, new Date(), attachmentMeta);

    setIsSubmitting(true);
    try {
      await submitInquiryToCloud(record);
      void sendInquiryEmailAlert(record);
      const updatedList = saveStoredInquiry(record);
      setRecentInquiries(updatedList);
      setSubmittedRecord(record);
      setErrors({});
      handleClearAllMedia();
      setFormData({
        fullName: '',
        email: '',
        companyName: '',
        propertyAddress: '',
        projectType: preselectedProjectType || PROJECT_TYPE_OPTIONS[0],
        footageLink: '',
        projectDescription: '',
        additionalInfo: '',
      });
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 180, behavior: 'smooth' });
      }
    } catch {
      setSubmitError(
        `We couldn't submit your inquiry right now. Please check your connection and try again, or email us directly at ${STUDIO_EMAIL}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(STUDIO_EMAIL).catch(() => {});
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#F3F5F7] border-b border-[#DCE3EA] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B] shrink-0" />
              <p className="text-sm font-medium text-[#9A7418]">
                {INQUIRIES_OPEN ? 'Start a Conversation' : `Launching ${LAUNCH_DATE_LABEL}`}
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#102A43] leading-[1.1]">
              Request a Custom Project Quote.
            </h1>
            <p className="text-base sm:text-lg text-[#202B35]/80 leading-relaxed">
              Send your listing details, phone or camera footage link, and timeline. Based in{' '}
              {STUDIO_REGION} and serving Wilmington, Burgaw, Wallace, Jacksonville, Surf City, and
              clients nationwide, every submission goes straight to our editing desk.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Body */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Studio Contact & Socials */}
          <aside className="lg:col-span-4 space-y-10">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-[#102A43] tracking-tight">
                Direct Studio Contact
              </h2>
              <p className="text-sm text-[#202B35]/80 leading-relaxed">
                Prefer to email your project brief or a shared folder link directly? Reach our
                post-production desk below.
              </p>

              <div className="p-5 rounded-lg bg-[#F3F5F7] border border-[#DCE3EA] space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[#627D98]">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Business Email</span>
                </div>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="block text-base font-semibold text-[#102A43] hover:text-[#627D98] transition-colors break-all"
                >
                  {STUDIO_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#102A43] hover:text-[#627D98] transition-colors"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Email address copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy email address</span>
                    </>
                  )}
                </button>
              </div>

              {/* External Google Form Intake Link — Highlighted Primary Sidebar Card */}
              <div
                data-testid="google-form-card"
                className="relative overflow-hidden p-6 rounded-xl bg-[#102A43] text-white border border-[#102A43] border-t-4 border-t-[#E5C15C] shadow-lg shadow-[#102A43]/15 space-y-4"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(229,193,92,0.16),transparent_60%)]"
                />
                <div className="relative space-y-1.5">
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-[#F0D589]">
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Project Intake Form</span>
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-white">
                    Fastest Way to Get Started
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D9E2EC] leading-relaxed">
                    Submit your listing details, photo links, and target delivery date directly
                    through our Google Form.
                  </p>
                </div>
                <a
                  href={PROJECT_INTAKE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#0B1F33] bg-[#E5C15C] rounded-md hover:bg-[#F0D589] shadow-sm transition-all whitespace-nowrap"
                >
                  <span>Open Google Form</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              {/* Quick Turnaround Option (24–72 Hours) */}
              <div
                data-testid="quick-turnaround"
                className="p-5 rounded-lg bg-[#F3F5F7] border border-[#DCE3EA] space-y-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#627D98]">
                    <Clock className="w-4 h-4" aria-hidden="true" />
                    <span>Quick Turnaround</span>
                  </div>
                  <span className="text-xs font-mono tabular-nums font-medium text-[#102A43]">
                    24 – 72 Hours
                  </span>
                </div>

                <div
                  role="tablist"
                  aria-label="Estimated video turnaround options"
                  className="grid grid-cols-3 border border-[#DCE3EA] rounded-md overflow-hidden bg-white"
                >
                  {TURNAROUND_OPTIONS.map((option) => {
                    const active = selectedTurnaround === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedTurnaround(option.id)}
                        className={`py-2 px-1 text-xs font-semibold font-mono tabular-nums transition-colors ${
                          active
                            ? 'bg-[#102A43] text-white'
                            : 'text-[#627D98] hover:text-[#102A43] hover:bg-[#F3F5F7]'
                        }`}
                      >
                        {option.window.replace(' Hours', 'h')}
                      </button>
                    );
                  })}
                </div>

                {(() => {
                  const activeOption =
                    TURNAROUND_OPTIONS.find((o) => o.id === selectedTurnaround) ??
                    TURNAROUND_OPTIONS[1];
                  return (
                    <div className="space-y-1 text-xs leading-relaxed">
                      <p className="font-semibold text-[#102A43]">
                        {activeOption.window} · {activeOption.tier}
                      </p>
                      <p className="text-[#202B35]/80">{activeOption.detail}</p>
                    </div>
                  );
                })()}

                <div className="pt-3 border-t border-[#DCE3EA] flex items-start gap-2 text-[11px] text-[#202B35]/85 leading-relaxed">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#CA9C2B] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>
                    <span className="font-semibold text-[#102A43]">On-Time Guarantee:</span> First
                    drafts delivered within 24–72 business hrs (Mon–Fri) of complete footage &amp;
                    payment—or get <span className="font-semibold text-[#9A7418]">$20 off your next reel</span>.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-[#DCE3EA] space-y-4">
              <h3 className="text-sm font-semibold text-[#102A43]">Studio Hours &amp; Response</h3>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#627D98]">Editing Desk</dt>
                  <dd className="text-[#202B35] font-medium">Monday – Friday</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#627D98]">Hours</dt>
                  <dd className="text-[#202B35] font-medium">9:00 AM – 6:00 PM ET</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#627D98]">Quote Response</dt>
                  <dd className="text-[#202B35] font-medium">Within 1 Business Day</dd>
                </div>
              </dl>
            </div>

            <div className="pt-8 border-t border-[#DCE3EA] space-y-3">
              <h3 className="text-sm font-semibold text-[#102A43]">Service Area</h3>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#627D98]">Studio Base</dt>
                  <dd className="text-[#202B35] font-medium text-right">{STUDIO_REGION}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#627D98]">Remote Delivery</dt>
                  <dd className="text-[#202B35] font-medium text-right">
                    Nationwide (U.S.)
                  </dd>
                </div>
              </dl>
              <p className="text-xs text-[#627D98] leading-relaxed pt-1">
                Locally serving {LOCAL_COMMUNITIES_TEXT}.
              </p>
            </div>

            <div className="pt-8 border-t border-[#DCE3EA] space-y-4">
              <h3 className="text-sm font-semibold text-[#102A43]">Social Media</h3>
              <ul className="space-y-3 text-sm">
                {[
                  {
                    platform: 'Instagram',
                    handle: '@harborlinevisuals',
                    href: 'https://instagram.com',
                  },
                  {
                    platform: 'YouTube',
                    handle: 'HarborLine Visuals Studio',
                    href: 'https://youtube.com',
                  },
                  {
                    platform: 'Vimeo',
                    handle: 'vimeo.com/harborlinevisuals',
                    href: 'https://vimeo.com',
                  },
                  {
                    platform: 'LinkedIn',
                    handle: 'HarborLine Visuals',
                    href: 'https://linkedin.com',
                  },
                ].map((item) => (
                  <li key={item.platform}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 py-1 text-[#202B35] hover:text-[#102A43] group transition-colors"
                    >
                      <span>
                        <span className="font-medium text-[#102A43]">{item.platform}</span>
                        <span className="mx-2 text-[#627D98]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#627D98] group-hover:text-[#102A43] transition-colors">
                          {item.handle}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#627D98] group-hover:text-[#102A43] shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Right Column: Project Inquiry Form / Confirmation */}
          <div className="lg:col-span-8 space-y-10">
            {submittedRecord ? (
              <div
                data-testid="inquiry-confirmation"
                className="p-8 sm:p-10 rounded-lg bg-[#F3F5F7] border border-[#DCE3EA] space-y-6"
              >
                <div className="flex items-start gap-4">
                  <CheckCircle2
                    className="w-7 h-7 text-[#102A43] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="space-y-1.5">
                    <p className="text-xs font-mono text-[#627D98] tabular-nums">
                      Reference {submittedRecord.referenceCode}
                    </p>
                    <h2 className="text-2xl font-bold text-[#102A43] tracking-tight">
                      Inquiry Received
                    </h2>
                    <p className="text-sm text-[#202B35]/85 leading-relaxed">
                      Thank you, {submittedRecord.fullName}. Your project details for{' '}
                      <span className="font-semibold text-[#102A43]">
                        {submittedRecord.projectType}
                      </span>{' '}
                      have been delivered to our studio inbox. We will follow up at{' '}
                      <span className="font-medium">{submittedRecord.email}</span> with next
                      steps and a tailored quote.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#DCE3EA] text-sm">
                  <div>
                    <dt className="text-xs text-[#627D98]">Client</dt>
                    <dd className="font-medium text-[#102A43] mt-0.5">
                      {submittedRecord.fullName}
                      {submittedRecord.companyName ? ` · ${submittedRecord.companyName}` : ''}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#627D98]">Type of Project</dt>
                    <dd className="font-medium text-[#102A43] mt-0.5">
                      {submittedRecord.projectType}
                    </dd>
                  </div>
                  {submittedRecord.propertyAddress && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#627D98]">Property Address</dt>
                      <dd className="font-medium text-[#102A43] mt-0.5">
                        {submittedRecord.propertyAddress}
                      </dd>
                    </div>
                  )}
                  {submittedRecord.footageLink && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#627D98]">Shared Footage Link</dt>
                      <dd className="mt-0.5">
                        <a
                          href={submittedRecord.footageLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-medium text-[#102A43] underline underline-offset-4 hover:text-[#627D98] break-all"
                        >
                          <span>{submittedRecord.footageLink}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#627D98]">Project Summary</dt>
                    <dd className="text-[#202B35] mt-0.5 leading-relaxed">
                      {submittedRecord.projectDescription}
                    </dd>
                  </div>
                  {submittedRecord.attachments && submittedRecord.attachments.length > 0 && (
                    <div className="sm:col-span-2 pt-3 border-t border-[#DCE3EA]">
                      <dt className="text-xs text-[#627D98]">
                        Selected File Details ({submittedRecord.attachments.length})
                      </dt>
                      <dd className="mt-2 space-y-1.5">
                        {submittedRecord.attachments.map((file) => (
                          <div
                            key={file.id}
                            className="flex items-center justify-between gap-3 py-1.5 px-3 rounded bg-white border border-[#DCE3EA] text-xs"
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              {file.kind === 'video' ? (
                                <Film
                                  className="w-3.5 h-3.5 text-[#102A43] shrink-0"
                                  aria-hidden="true"
                                />
                              ) : (
                                <ImageIcon
                                  className="w-3.5 h-3.5 text-[#102A43] shrink-0"
                                  aria-hidden="true"
                                />
                              )}
                              <span className="font-medium text-[#102A43] truncate">
                                {file.name}
                              </span>
                            </span>
                            <span className="text-[#627D98] font-mono tabular-nums shrink-0">
                              {file.kind === 'video' ? 'Video' : 'Photo'} ·{' '}
                              {formatFileSize(file.sizeBytes)}
                            </span>
                          </div>
                        ))}
                        <p className="text-[11px] text-[#627D98] pt-1 leading-relaxed">
                          If you did not include a cloud folder link above, please email your
                          original photo and video files to{' '}
                          <a
                            href={`mailto:${STUDIO_EMAIL}`}
                            className="underline hover:text-[#102A43]"
                          >
                            {STUDIO_EMAIL}
                          </a>{' '}
                          referencing {submittedRecord.referenceCode}.
                        </p>
                      </dd>
                    </div>
                  )}
                </dl>

                {/* Payment Guidance / Direct Stripe Payment Link */}
                {(() => {
                  const confirmationPayUrl = getStripePaymentUrl(submittedRecord.projectType);
                  return (
                    <div
                      data-testid="confirmation-payment-box"
                      className="p-5 sm:p-6 rounded-lg bg-white border border-[#DCE3EA] border-t-2 border-t-[#CA9C2B] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A7418]">
                          <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Next Step · Payment</span>
                        </p>
                        <h3 className="text-base font-bold text-[#102A43]">
                          {confirmationPayUrl
                            ? `Ready to pay for ${submittedRecord.projectType}?`
                            : 'Receive Your Secure Stripe Payment Link'}
                        </h3>
                        <p className="text-xs text-[#202B35]/80 leading-relaxed">
                          {confirmationPayUrl
                            ? PAYMENT_METHODS_NOTE
                            : `We will send a secure Stripe payment link for ${submittedRecord.projectType} referencing ${submittedRecord.referenceCode}—or request one directly right now.`}
                        </p>
                      </div>
                      {confirmationPayUrl ? (
                        <a
                          href={confirmationPayUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors whitespace-nowrap shrink-0"
                        >
                          <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Pay Now with Stripe</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
                        </a>
                      ) : (
                        <a
                          href={buildPaymentRequestMailto(
                            submittedRecord.projectType,
                            submittedRecord.referenceCode
                          )}
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#102A43] bg-[#F3F5F7] border border-[#DCE3EA] rounded-md hover:border-[#102A43] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                        >
                          <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Request Payment Link</span>
                        </a>
                      )}
                    </div>
                  );
                })()}

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-6 py-3 text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {!INQUIRIES_OPEN && (
                  <div
                    data-testid="prelaunch-banner"
                    className="rounded-lg border border-[#DCE3EA] border-t-2 border-t-[#CA9C2B] bg-[#F3F5F7] p-6 sm:p-7 space-y-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <CalendarClock
                        className="w-5 h-5 text-[#102A43] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="space-y-1">
                        <p className="text-base font-semibold text-[#102A43]">
                          Get Notified on Launch Day — {LAUNCH_DATE_LABEL}
                        </p>
                        <p className="text-xs sm:text-sm text-[#202B35]/80 leading-relaxed">
                          Project submissions are paused while we finish preparing the studio.
                          Drop your email below and we&apos;ll send one quick note the moment
                          bookings open for Wilmington, coastal NC, and nationwide clients.
                        </p>
                      </div>
                    </div>
                    <LaunchNotifyForm
                      source="contact_page"
                      variant="light"
                      inputId="contact-launch-email"
                      buttonLabel="Notify Me"
                    />
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="overflow-hidden rounded-xl bg-white border-2 border-[#102A43]/15 border-t-4 border-t-[#CA9C2B] shadow-xl shadow-[#102A43]/10"
                >
                  <div className="relative bg-[#102A43] text-white px-6 sm:px-10 py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_100%_0%,rgba(229,193,92,0.18),transparent_65%)]"
                    />
                    <div className="relative space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#E5C15C] shrink-0" />
                        <p className="text-xs font-bold tracking-wider uppercase text-[#F0D589]">
                          Start Your Edit
                        </p>
                      </div>
                      <h2 className="text-2xl sm:text-[1.75rem] font-bold text-white tracking-tight">
                        Project Inquiry Form
                      </h2>
                      <p className="text-sm text-[#D9E2EC]">
                        {INQUIRIES_OPEN ? (
                          <>
                            Complete the brief below — fields marked with{' '}
                            <span className="text-[#F0D589] font-semibold">*</span> are required.
                          </>
                        ) : (
                          `Preview the fields below—submissions open ${LAUNCH_DATE_LABEL}.`
                        )}
                      </p>
                    </div>
                    <a
                      href={PROJECT_INTAKE_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold text-[#0B1F33] bg-[#E5C15C] rounded-md hover:bg-[#F0D589] shadow-sm transition-all whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      <span>Open Google Form</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="p-6 sm:p-10 space-y-6">

                {(() => {
                  const selectedDetail = getPackageDetail(formData.projectType);
                  if (!selectedDetail) return null;
                  return (
                    <PackageSummaryCard
                      detail={selectedDetail}
                      eyebrow="Selected Package Overview"
                      paymentUrl={getStripePaymentUrl(formData.projectType)}
                      paymentLabel={`Pay ${selectedDetail.priceLabel} with Stripe`}
                      testId="selected-package-summary"
                    />
                  );
                })()}

                <fieldset
                  disabled={!INQUIRIES_OPEN}
                  className="space-y-6 disabled:opacity-60 disabled:cursor-not-allowed"
                >

                {submitError && (
                  <div
                    role="alert"
                    className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800 leading-relaxed"
                  >
                    {submitError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-full-name"
                      className="block text-sm font-medium text-[#102A43]"
                    >
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="Jordan Mercer"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                      className={`w-full px-4 py-3 text-sm rounded-md border bg-white text-[#202B35] placeholder:text-[#627D98]/60 transition-colors ${
                        errors.fullName
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#DCE3EA] focus:border-[#102A43]'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="error-full-name" role="alert" className="text-xs text-red-700">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* Email Address */}
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#102A43]"
                    >
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="jordan@coastalbrokerage.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className={`w-full px-4 py-3 text-sm rounded-md border bg-white text-[#202B35] placeholder:text-[#627D98]/60 transition-colors ${
                        errors.email
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#DCE3EA] focus:border-[#102A43]'
                      }`}
                    />
                    {errors.email && (
                      <p id="error-email" role="alert" className="text-xs text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Business / Company Name */}
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-company"
                      className="block text-sm font-medium text-[#102A43]"
                    >
                      Business / Brokerage Name
                    </label>
                    <input
                      id="contact-company"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      value={formData.companyName}
                      onChange={(e) => handleFieldChange('companyName', e.target.value)}
                      placeholder="Brokerage, Studio, or Agency Name"
                      className="w-full px-4 py-3 text-sm rounded-md border border-[#DCE3EA] bg-white text-[#202B35] placeholder:text-[#627D98]/60 focus:border-[#102A43] transition-colors"
                    />
                  </div>

                  {/* Type of Project */}
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-project-type"
                      className="block text-sm font-medium text-[#102A43]"
                    >
                      Type of Project <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={(e) => handleFieldChange('projectType', e.target.value)}
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={
                        errors.projectType ? 'error-project-type' : undefined
                      }
                      className={`w-full px-4 py-3 text-sm rounded-md border bg-white text-[#202B35] transition-colors ${
                        errors.projectType
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#DCE3EA] focus:border-[#102A43]'
                      }`}
                    >
                      {PROJECT_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p id="error-project-type" role="alert" className="text-xs text-red-700">
                        {errors.projectType}
                      </p>
                    )}
                  </div>
                </div>

                {/* Property Address + Cloud Footage Link */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-property-address"
                      className="block text-sm font-medium text-[#102A43]"
                    >
                      Property Address{' '}
                      <span className="text-[#627D98] font-normal">(Optional)</span>
                    </label>
                    <input
                      id="contact-property-address"
                      name="propertyAddress"
                      type="text"
                      value={formData.propertyAddress}
                      onChange={(e) => handleFieldChange('propertyAddress', e.target.value)}
                      placeholder="e.g. 420 Market St, Wilmington, NC"
                      aria-invalid={Boolean(errors.propertyAddress)}
                      className={`w-full px-4 py-3 text-sm rounded-md border bg-white text-[#202B35] placeholder:text-[#627D98]/60 transition-colors ${
                        errors.propertyAddress
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#DCE3EA] focus:border-[#102A43]'
                      }`}
                    />
                    {errors.propertyAddress && (
                      <p role="alert" className="text-xs text-red-700">
                        {errors.propertyAddress}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-footage-link"
                      className="block text-sm font-medium text-[#102A43]"
                    >
                      Cloud Footage Link{' '}
                      <span className="text-[#627D98] font-normal">(Recommended)</span>
                    </label>
                    <div className="relative">
                      <Link2
                        className="w-4 h-4 text-[#627D98] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        id="contact-footage-link"
                        name="footageLink"
                        type="url"
                        value={formData.footageLink}
                        onChange={(e) => handleFieldChange('footageLink', e.target.value)}
                        placeholder="https://icloud.com, Drive, Dropbox, or WeTransfer"
                        aria-invalid={Boolean(errors.footageLink)}
                        aria-describedby={
                          errors.footageLink ? 'error-footage-link' : 'help-footage-link'
                        }
                        className={`w-full pl-10 pr-4 py-3 text-sm rounded-md border bg-white text-[#202B35] placeholder:text-[#627D98]/60 transition-colors ${
                          errors.footageLink
                            ? 'border-red-600 focus:border-red-600'
                            : 'border-[#DCE3EA] focus:border-[#102A43]'
                        }`}
                      />
                    </div>
                    {errors.footageLink ? (
                      <p id="error-footage-link" role="alert" className="text-xs text-red-700">
                        {errors.footageLink}
                      </p>
                    ) : (
                      <p id="help-footage-link" className="text-[11px] text-[#627D98]">
                        Best way to share full-resolution phone or camera video folders.
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Description */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-description"
                    className="block text-sm font-medium text-[#102A43]"
                  >
                    Project Description <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-description"
                    name="projectDescription"
                    rows={4}
                    required
                    value={formData.projectDescription}
                    onChange={(e) => handleFieldChange('projectDescription', e.target.value)}
                    placeholder="Share property type, desired deliverables (walkthrough, vertical reels, twilight highlights), and target delivery date..."
                    aria-invalid={Boolean(errors.projectDescription)}
                    aria-describedby={
                      errors.projectDescription ? 'error-description' : undefined
                    }
                    className={`w-full px-4 py-3 text-sm rounded-md border bg-white text-[#202B35] placeholder:text-[#627D98]/60 transition-colors resize-y ${
                      errors.projectDescription
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#DCE3EA] focus:border-[#102A43]'
                    }`}
                  />
                  {errors.projectDescription && (
                    <p id="error-description" role="alert" className="text-xs text-red-700">
                      {errors.projectDescription}
                    </p>
                  )}
                </div>

                {/* Additional Information */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-additional"
                    className="block text-sm font-medium text-[#102A43]"
                  >
                    Additional Information
                  </label>
                  <textarea
                    id="contact-additional"
                    name="additionalInfo"
                    rows={3}
                    value={formData.additionalInfo}
                    onChange={(e) => handleFieldChange('additionalInfo', e.target.value)}
                    placeholder="Optional: shooting device (phone, camera, drone, or LOG/RAW), music preferences, branding notes, or monthly listing volume."
                    className="w-full px-4 py-3 text-sm rounded-md border border-[#DCE3EA] bg-white text-[#202B35] placeholder:text-[#627D98]/60 focus:border-[#102A43] transition-colors resize-y"
                  />
                </div>

                {/* Photos & Videos Upload */}
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <label
                      htmlFor="contact-media-upload"
                      className="block text-sm font-medium text-[#102A43]"
                    >
                      Photos &amp; Videos{' '}
                      <span className="text-[#627D98] font-normal">(Optional)</span>
                    </label>
                    {selectedMedia.length > 0 && (
                      <div className="flex items-center gap-3 text-xs text-[#627D98]">
                        <span className="tabular-nums">
                          {selectedMedia.length} of {MAX_ATTACHMENTS} selected
                        </span>
                        <button
                          type="button"
                          onClick={handleClearAllMedia}
                          className="font-medium text-[#102A43] hover:text-[#627D98] transition-colors"
                        >
                          Clear all
                        </button>
                      </div>
                    )}
                  </div>

                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`rounded-md border border-dashed p-6 transition-colors ${
                      isDraggingOver
                        ? 'border-[#102A43] bg-[#E8EEF4]'
                        : 'border-[#C7D2DE] bg-[#F3F5F7]/70'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      id="contact-media-upload"
                      name="mediaAttachments"
                      type="file"
                      multiple
                      accept={ACCEPTED_MEDIA_INPUT}
                      onChange={handleFileInputChange}
                      className="sr-only"
                      aria-describedby="contact-media-help"
                    />
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <Upload
                          className="w-5 h-5 text-[#102A43] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1">
                          <p className="text-sm font-medium text-[#102A43]">
                            Preview listing photos or video clips from your phone or computer
                          </p>
                          <p
                            id="contact-media-help"
                            className="text-xs text-[#627D98] leading-relaxed"
                          >
                            HEIC, JPG, PNG, WEBP up to 25 MB · MOV, MP4, WEBM up to 250 MB · Up to{' '}
                            {MAX_ATTACHMENTS} files
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={selectedMedia.length >= MAX_ATTACHMENTS}
                        className="px-4 py-2.5 text-xs font-semibold text-[#102A43] bg-white border border-[#102A43]/25 rounded-md hover:border-[#102A43] hover:bg-[#102A43] hover:text-white transition-colors whitespace-nowrap shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Add Photos or Videos
                      </button>
                    </div>
                  </div>

                  {mediaErrors.length > 0 && (
                    <div
                      role="alert"
                      data-testid="media-upload-error"
                      className="rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800 space-y-1"
                    >
                      {mediaErrors.map((err, idx) => (
                        <p key={`${idx}_${err}`}>{err}</p>
                      ))}
                    </div>
                  )}

                  {selectedMedia.length > 0 && (
                    <ul
                      data-testid="selected-media-list"
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      {selectedMedia.map((item) => (
                        <li
                          key={item.id}
                          className="flex items-center gap-3 p-2.5 rounded-md border border-[#DCE3EA] bg-white"
                        >
                          <div className="relative w-14 h-14 rounded overflow-hidden bg-[#0B1F33] shrink-0 flex items-center justify-center">
                            {item.kind === 'video' ? (
                              <>
                                <video
                                  src={item.previewUrl}
                                  muted
                                  playsInline
                                  preload="metadata"
                                  className="w-full h-full object-cover opacity-85"
                                  aria-hidden="true"
                                />
                                <div className="absolute inset-0 flex items-center justify-center bg-[#0B1F33]/30">
                                  <Film className="w-4 h-4 text-white" aria-hidden="true" />
                                </div>
                              </>
                            ) : (
                              <img
                                src={item.previewUrl}
                                alt={`Preview of ${item.file.name}`}
                                className="w-full h-full object-cover"
                              />
                            )}
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="text-xs font-medium text-[#102A43] truncate">
                              {item.file.name}
                            </p>
                            <p className="text-[11px] text-[#627D98] font-mono tabular-nums">
                              {item.kind === 'video' ? 'Video' : 'Photo'} ·{' '}
                              {formatFileSize(item.file.size)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveMedia(item.id)}
                            aria-label={`Remove ${item.file.name}`}
                            className="p-1.5 rounded text-[#627D98] hover:text-[#102A43] hover:bg-[#F3F5F7] transition-colors shrink-0"
                          >
                            <X className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="text-[11px] text-[#627D98] leading-relaxed">
                    Supports phone libraries (including iPhone HEIC/MOV and Android photos/clips).
                    Selected file names and sizes are sent with your inquiry to our Studio Inbox;
                    to transfer the full-resolution media files, paste a Cloud Footage Link above
                    or email {STUDIO_EMAIL}.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#627D98]">
                    {INQUIRIES_OPEN
                      ? 'Every quote is custom-prepared based on your project requirements.'
                      : `Submissions open ${LAUNCH_DATE_LABEL}.`}
                  </p>
                  <button
                    type="submit"
                    disabled={!INQUIRIES_OPEN || isSubmitting}
                    className="px-9 py-3.5 text-sm font-bold text-white bg-[#102A43] border-b-2 border-[#E5C15C] rounded-md shadow-md hover:bg-[#1C3D5A] hover:shadow-lg transition-all whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:bg-[#102A43]"
                  >
                    {!INQUIRIES_OPEN
                      ? `Opens ${LAUNCH_DATE_LABEL}`
                      : isSubmitting
                      ? 'Submitting…'
                      : 'Submit Inquiry'}
                  </button>
                </div>
                </fieldset>
                  </div>
                </form>
              </div>
            )}

            {/* Saved Recent Inquiries List (visitor's own browser history) */}
            {recentInquiries.length > 0 && (
              <div className="pt-6 border-t border-[#DCE3EA] space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-sm font-semibold text-[#102A43]">
                    Your Recent Submitted Inquiries ({recentInquiries.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      clearStoredInquiries();
                      setRecentInquiries([]);
                    }}
                    className="text-xs font-medium text-[#627D98] hover:text-[#102A43] underline underline-offset-4 transition-colors whitespace-nowrap"
                  >
                    Clear
                  </button>
                </div>
                <div className="space-y-3">
                  {recentInquiries.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-md bg-[#F3F5F7] border border-[#DCE3EA] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5">
                        <p className="font-semibold text-[#102A43]">
                          {item.projectType}
                          {item.propertyAddress ? ` · ${item.propertyAddress}` : ''}
                        </p>
                        <p className="text-[#627D98]">
                          {item.fullName}
                          {item.companyName ? ` · ${item.companyName}` : ''} · {item.email}
                          {item.attachments && item.attachments.length > 0
                            ? ` · ${item.attachments.length} ${
                                item.attachments.length === 1 ? 'file' : 'files'
                              } listed`
                            : ''}
                        </p>
                      </div>
                      <span className="font-mono tabular-nums text-[#627D98] shrink-0">
                        {item.referenceCode}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
