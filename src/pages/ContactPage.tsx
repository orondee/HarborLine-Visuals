import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail } from 'lucide-react';
import { PROJECT_TYPE_OPTIONS } from '../data/services';
import type {
  InquiryFormData,
  InquirySubmission,
  InquiryValidationErrors,
} from '../types/site';
import {
  createInquiryRecord,
  hasValidationErrors,
  loadStoredInquiries,
  saveStoredInquiry,
  validateInquiry,
} from '../utils/inquiryValidation';

interface ContactPageProps {
  preselectedProjectType?: string;
}

const STUDIO_EMAIL = 'studio@harborlinevisuals.com';

export function ContactPage({ preselectedProjectType }: ContactPageProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    companyName: '',
    projectType: preselectedProjectType || PROJECT_TYPE_OPTIONS[0],
    projectDescription: '',
    additionalInfo: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquirySubmission | null>(null);
  const [recentInquiries, setRecentInquiries] = useState<InquirySubmission[]>(() =>
    loadStoredInquiries()
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Sync preselected project type when user arrives from a Service card or Video Player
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

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validationErrors = validateInquiry(formData);
    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    const record = createInquiryRecord(formData);
    const updatedList = saveStoredInquiry(record);
    setRecentInquiries(updatedList);
    setSubmittedRecord(record);
    setErrors({});
    setFormData({
      fullName: '',
      email: '',
      companyName: '',
      projectType: preselectedProjectType || PROJECT_TYPE_OPTIONS[0],
      projectDescription: '',
      additionalInfo: '',
    });
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 180, behavior: 'smooth' });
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
            <p className="text-sm font-medium text-[#627D98]">Start a Conversation</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#102A43] leading-[1.1]">
              Request a Custom Project Quote.
            </h1>
            <p className="text-base sm:text-lg text-[#202B35]/80 leading-relaxed">
              Tell us about your listing, footage volume, and timeline. Our studio team will
              respond with a clear project plan and tailored quote.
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
                Prefer to email your project brief or raw footage link directly? Reach our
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
                  <dd className="text-[#202B35] font-medium">9:00 AM – 6:00 PM PST</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#627D98]">Quote Response</dt>
                  <dd className="text-[#202B35] font-medium">Within 1 Business Day</dd>
                </div>
              </dl>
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
                      Thank you, {submittedRecord.fullName}. We have logged your project details
                      for <span className="font-semibold text-[#102A43]">{submittedRecord.projectType}</span>{' '}
                      and will follow up at <span className="font-medium">{submittedRecord.email}</span>{' '}
                      with next steps and a custom quote.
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
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#627D98]">Project Summary</dt>
                    <dd className="text-[#202B35] mt-0.5 leading-relaxed">
                      {submittedRecord.projectDescription}
                    </dd>
                  </div>
                </dl>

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
              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-10 rounded-lg bg-white border border-[#DCE3EA] space-y-6"
              >
                <div className="space-y-1.5 pb-2 border-b border-[#F3F5F7]">
                  <h2 className="text-2xl font-bold text-[#102A43] tracking-tight">
                    Project Inquiry Form
                  </h2>
                  <p className="text-sm text-[#627D98]">
                    Fields marked with <span className="text-[#102A43]">*</span> are required.
                  </p>
                </div>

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
                      Business / Company Name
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
                    placeholder="Optional: camera format (LOG/RAW), cloud footage link, music style preferences, or monthly listing volume."
                    className="w-full px-4 py-3 text-sm rounded-md border border-[#DCE3EA] bg-white text-[#202B35] placeholder:text-[#627D98]/60 focus:border-[#102A43] transition-colors resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#627D98]">
                    Every quote is custom-prepared based on your project requirements.
                  </p>
                  <button
                    type="submit"
                    className="px-8 py-3.5 text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors whitespace-nowrap"
                  >
                    Submit Inquiry
                  </button>
                </div>
              </form>
            )}

            {/* Saved Recent Inquiries List (only shown once user submits an inquiry) */}
            {recentInquiries.length > 0 && (
              <div className="pt-6 border-t border-[#DCE3EA] space-y-4">
                <h3 className="text-sm font-semibold text-[#102A43]">
                  Your Recent Submitted Inquiries ({recentInquiries.length})
                </h3>
                <div className="space-y-3">
                  {recentInquiries.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="p-4 rounded-md bg-[#F3F5F7] border border-[#DCE3EA] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                    >
                      <div className="space-y-0.5">
                        <p className="font-semibold text-[#102A43]">{item.projectType}</p>
                        <p className="text-[#627D98]">
                          {item.fullName}
                          {item.companyName ? ` · ${item.companyName}` : ''} · {item.email}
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
