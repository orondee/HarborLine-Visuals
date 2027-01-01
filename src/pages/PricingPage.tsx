import { useEffect, useState } from 'react';
import { ArrowRight, CreditCard, ExternalLink, Lock, Maximize2, ShieldCheck, X } from 'lucide-react';
import { INQUIRIES_OPEN, LAUNCH_DATE_LABEL } from '../config/launch';
import {
  buildPaymentRequestMailto,
  getStripePaymentUrl,
  hasAnyStripePaymentLink,
  PAYMENT_METHODS_NOTE,
  PAYMENT_STEPS,
} from '../config/payments';
import { PRICING_SHEET_IMAGE } from '../data/assets';
import { SERVICE_AREA_SUMMARY } from '../data/location';
import {
  getPackageDetail,
  PRICING_BUNDLES,
  PRICING_INDIVIDUAL_SERVICES,
  PRICING_SPECIAL,
} from '../data/services';
import { CtaSection } from '../components/CtaSection';
import { MediaImage } from '../components/MediaImage';
import { PackageSummaryCard } from '../components/PackageSummaryCard';

interface PricingPageProps {
  onSelectPackage: (projectType: string) => void;
  onStartProject: () => void;
}

export function PricingPage({ onSelectPackage, onStartProject }: PricingPageProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [expandedService, setExpandedService] = useState<string | null>(null);

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <div>
      {/* Pricing Header */}
      <section className="bg-[#F3F5F7] border-b border-[#DCE3EA] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B] shrink-0" />
              <p className="text-sm font-medium text-[#9A7418]">
                {INQUIRIES_OPEN
                  ? '2027 Launch Pricing'
                  : `2027 Launch Pricing · Opening ${LAUNCH_DATE_LABEL}`}
              </p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#102A43] leading-[1.1]">
              Transparent Rates for Real Estate Video Editing.
            </h1>
            <p className="text-base sm:text-lg text-[#202B35]/80 leading-relaxed">
              Send us listing photos, phone clips, or professional camera footage. Start with
              our $60 first-time customer special, choose individual services as you list, or
              save on multi-reel bundles tailored to active agents and studios.
            </p>
            <p className="text-sm text-[#627D98] leading-relaxed">{SERVICE_AREA_SUMMARY}</p>
          </div>
        </div>
      </section>

      {/* How Payment Works Guide */}
      <section
        aria-labelledby="how-payment-works-heading"
        className="bg-white border-b border-[#DCE3EA] py-10 lg:py-12"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2
              id="how-payment-works-heading"
              className="text-sm font-semibold tracking-wide text-[#102A43]"
            >
              How Payment &amp; Delivery Work
            </h2>
            <p className="inline-flex items-center gap-1.5 text-xs text-[#627D98]">
              <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{PAYMENT_METHODS_NOTE}</span>
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {PAYMENT_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative pt-4 border-t border-[#DCE3EA] space-y-1.5"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[-1px] w-7 h-[1.5px] bg-[#CA9C2B]"
                />
                <p className="text-xs font-mono font-medium text-[#9A7418] tabular-nums">
                  {item.step}
                </p>
                <h3 className="text-sm font-bold text-[#102A43]">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#202B35]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <div className="pt-3 border-t border-[#F3F5F7] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#627D98]">
            <p>
              <span className="font-semibold text-[#102A43]">Revision &amp; Delivery Policy:</span>{' '}
              Every reel includes 1 revision round (additional rounds $20). Clock starts once
              payment, details, and complete footage are received.
            </p>
            <p className="inline-flex items-center gap-1.5 shrink-0 text-[#102A43]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#CA9C2B] shrink-0" aria-hidden="true" />
              <span>
                <span className="font-semibold">On-Time Guarantee:</span> Past 72 business hrs
                (Mon–Fri) = <span className="font-semibold text-[#9A7418]">$20 off next reel</span>
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Rate Card Photo + Structured Selectable Options */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Uploaded Official Rate Card Image */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Enlarge 2027 Launch Pricing sheet"
              className="group relative block w-full overflow-hidden rounded-lg border border-[#DCE3EA] bg-[#F3F5F7] shadow-sm transition-all duration-200 hover:border-[#CA9C2B] hover:shadow-md focus-visible:outline-offset-2"
            >
              <MediaImage
                src={PRICING_SHEET_IMAGE}
                alt="HarborLine Visuals 2027 Launch Pricing sheet showing First-Time Customer Special $60 and individual reel services"
                loading="eager"
                className="w-full h-auto block object-contain"
                fallbackTitle="2027 Launch Pricing"
              />
            </button>
            <div className="flex items-center justify-between gap-4 text-xs text-[#627D98]">
              <span>Official 2027 Launch Pricing rate card</span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1.5 font-semibold text-[#102A43] hover:text-[#627D98] transition-colors whitespace-nowrap"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>View Full Size</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Packages Matching the Rate Card */}
          <div className="lg:col-span-7 space-y-12">
            {/* First-Time Customer Special */}
            <div className="relative overflow-hidden p-7 sm:p-9 rounded-xl bg-[#102A43] text-white border-t-4 border-t-[#E5C15C] flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-lg shadow-[#102A43]/15">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(229,193,92,0.16),transparent_60%)]"
              />
              <div className="relative space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F0D589]">
                  {PRICING_SPECIAL.label}
                </p>
                <div className="flex items-baseline gap-4">
                  <span
                    className="text-5xl font-bold tracking-tight font-mono tabular-nums text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {PRICING_SPECIAL.price}
                  </span>
                  <span className="text-base text-[#D9E2EC]">{PRICING_SPECIAL.subtitle}</span>
                </div>
              </div>

              {(() => {
                const specialPayUrl = getStripePaymentUrl(PRICING_SPECIAL.projectTypeValue);
                if (specialPayUrl) {
                  return (
                    <div className="relative flex flex-col items-stretch sm:items-end gap-2 shrink-0">
                      <a
                        href={specialPayUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#0B1F33] bg-[#E5C15C] rounded-md shadow-sm hover:bg-[#F0D589] transition-all whitespace-nowrap"
                      >
                        <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Pay {PRICING_SPECIAL.price} Now</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-70" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectPackage(PRICING_SPECIAL.projectTypeValue)}
                        className="text-xs font-medium text-[#D9E2EC] hover:text-white underline underline-offset-4 transition-colors"
                      >
                        Or submit project details first
                      </button>
                    </div>
                  );
                }
                return (
                  <button
                    type="button"
                    onClick={() => onSelectPackage(PRICING_SPECIAL.projectTypeValue)}
                    className="relative inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-[#0B1F33] bg-[#E5C15C] rounded-md shadow-sm hover:bg-[#F0D589] transition-all whitespace-nowrap shrink-0"
                  >
                    <span>Claim First Reel</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                );
              })()}
            </div>

            {/* Individual Services */}
            <div className="space-y-5">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-[#102A43] tracking-tight">
                  Individual Services
                </h2>
                <p className="text-sm text-[#627D98]">
                  Select any individual option to book an edit using your listing photos, phone
                  clips, or camera footage.
                </p>
              </div>

              <div className="border-t border-[#DCE3EA] divide-y divide-[#DCE3EA]">
                {PRICING_INDIVIDUAL_SERVICES.map((service) => {
                  const isExpanded = expandedService === service.projectTypeValue;
                  const detail = getPackageDetail(service.projectTypeValue);
                  const panelId = `pkg-preview-${service.name
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')}`;
                  const servicePayUrl = getStripePaymentUrl(service.projectTypeValue);
                  return (
                    <div key={service.name} className="py-5 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <span className="text-base sm:text-lg font-medium text-[#102A43]">
                          {service.name}
                        </span>

                        <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
                          <span className="text-xl font-bold text-[#102A43] font-mono tabular-nums mr-1 sm:mr-2">
                            {service.price}
                          </span>
                          <div className="flex items-center gap-2">
                            {servicePayUrl && (
                              <a
                                href={servicePayUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors whitespace-nowrap"
                              >
                                <CreditCard className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                <span>Pay Now</span>
                              </a>
                            )}
                            <button
                              type="button"
                              aria-expanded={isExpanded}
                              aria-controls={panelId}
                              onClick={() =>
                                setExpandedService((prev) =>
                                  prev === service.projectTypeValue
                                    ? null
                                    : service.projectTypeValue
                                )
                              }
                              className={`px-4 py-2 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap ${
                                isExpanded
                                  ? 'bg-[#102A43] text-white border-[#102A43]'
                                  : 'text-[#102A43] border-[#DCE3EA] hover:border-[#102A43] hover:bg-[#F3F5F7]'
                              }`}
                            >
                              {isExpanded ? 'Hide Details' : servicePayUrl ? 'Details' : 'Inquire'}
                            </button>
                          </div>
                        </div>
                      </div>

                      {isExpanded && detail && (
                        <div id={panelId} className="animate-hero-enter">
                          <PackageSummaryCard
                            detail={detail}
                            eyebrow="Package Overview"
                            paymentUrl={servicePayUrl}
                            paymentLabel={`Pay ${service.price} with Stripe`}
                            actionLabel={
                              INQUIRIES_OPEN
                                ? 'Continue to Inquiry Form'
                                : 'Continue to Quote Preview'
                            }
                            onAction={() => onSelectPackage(service.projectTypeValue)}
                            onDismiss={() => setExpandedService(null)}
                            testId="individual-service-preview"
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reel Bundles */}
            <div className="space-y-5">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-[#102A43] tracking-tight">
                  Reel Bundles
                </h2>
                <p className="text-sm text-[#627D98]">
                  Bundle upcoming listings and save on every standard reel. Bundle credits are
                  valid for 90 days from purchase.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {PRICING_BUNDLES.map((bundle) => {
                  const isExpanded = expandedService === bundle.projectTypeValue;
                  const panelId = `bundle-preview-${bundle.id}`;
                  const toggleBundle = () => {
                    const nextValue =
                      expandedService === bundle.projectTypeValue
                        ? null
                        : bundle.projectTypeValue;
                    setExpandedService(nextValue);
                    if (nextValue) {
                      window.requestAnimationFrame(() => {
                        document
                          .getElementById(panelId)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                      });
                    }
                  };
                  const bundlePayUrl = getStripePaymentUrl(bundle.projectTypeValue);
                  return (
                    <article
                      key={bundle.id}
                      onClick={toggleBundle}
                      className={`p-7 rounded-lg border flex flex-col justify-between gap-6 cursor-pointer transition-all ${
                        bundle.featured
                          ? 'bg-[#102A43] text-white border-[#102A43] border-t-2 border-t-[#E5C15C] hover:border-[#E5C15C]/70'
                          : 'bg-[#F3F5F7] text-[#102A43] border-[#DCE3EA] hover:border-[#CA9C2B]'
                      } ${isExpanded ? 'ring-2 ring-[#CA9C2B] ring-offset-2' : ''}`}
                    >
                      <div className="space-y-3">
                        <h3
                          className={`text-sm font-semibold tracking-wide ${
                            bundle.featured ? 'text-[#E8C872]' : 'text-[#9A7418]'
                          }`}
                        >
                          {bundle.name}
                        </h3>
                        <p
                          className="text-4xl font-bold tracking-tight font-mono tabular-nums"
                          style={{ fontFamily: 'var(--font-display)' }}
                        >
                          {bundle.price}
                        </p>
                        <p
                          className={`text-sm leading-relaxed ${
                            bundle.featured ? 'text-[#D9E2EC]' : 'text-[#202B35]/80'
                          }`}
                        >
                          {bundle.savings}
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        {bundlePayUrl && (
                          <a
                            href={bundlePayUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className={`w-full py-3 px-5 text-sm font-semibold rounded-md transition-colors inline-flex items-center justify-center gap-2 ${
                              bundle.featured
                                ? 'bg-white text-[#102A43] hover:bg-[#F3F5F7]'
                                : 'bg-[#102A43] text-white hover:bg-[#1C3D5A]'
                            }`}
                          >
                            <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>Pay {bundle.price} Now</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
                          </a>
                        )}
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={panelId}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBundle();
                          }}
                          className={`w-full py-3 px-5 text-sm font-semibold rounded-md transition-colors ${
                            bundlePayUrl
                              ? bundle.featured
                                ? 'bg-white/10 text-white border border-white/25 hover:bg-white/20'
                                : 'bg-white text-[#102A43] border border-[#DCE3EA] hover:border-[#102A43]'
                              : bundle.featured
                              ? 'bg-white text-[#102A43] hover:bg-[#F3F5F7]'
                              : 'bg-[#102A43] text-white hover:bg-[#1C3D5A]'
                          }`}
                        >
                          {isExpanded ? 'Hide Details' : `View ${bundle.name} Details`}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>

              {(() => {
                const activeBundle = PRICING_BUNDLES.find(
                  (bundle) => bundle.projectTypeValue === expandedService
                );
                if (!activeBundle) return null;
                const detail = getPackageDetail(activeBundle.projectTypeValue);
                if (!detail) return null;
                return (
                  <div id={`bundle-preview-${activeBundle.id}`} className="animate-hero-enter">
                    <PackageSummaryCard
                      detail={detail}
                      eyebrow="Bundle Overview"
                      paymentUrl={getStripePaymentUrl(activeBundle.projectTypeValue)}
                      paymentLabel={`Pay ${activeBundle.price} with Stripe`}
                      actionLabel={
                        INQUIRIES_OPEN
                          ? 'Continue to Inquiry Form'
                          : 'Continue to Quote Preview'
                      }
                      onAction={() => onSelectPackage(activeBundle.projectTypeValue)}
                      onDismiss={() => setExpandedService(null)}
                      testId="bundle-preview-card"
                    />
                  </div>
                );
              })()}
            </div>

            {/* Where to Pay — Stripe Payment Guidance */}
            <div
              data-testid="stripe-payment-guide"
              className="p-6 rounded-lg bg-white border border-[#DCE3EA] border-t-2 border-t-[#CA9C2B] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#9A7418]">
                  <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Secure Checkout via Stripe</span>
                </div>
                <h3 className="text-base font-bold text-[#102A43]">
                  Ready to Pay for a Package?
                </h3>
                <p className="text-sm text-[#202B35]/80 leading-relaxed">
                  {hasAnyStripePaymentLink()
                    ? 'Select “Pay Now” on any fixed reel or bundle above to check out safely with card, Apple Pay, or Google Pay. For custom quotes, we email a direct Stripe payment link.'
                    : 'All payments are processed securely through Stripe (card, Apple Pay, or Google Pay) with an automatic email receipt. Request a direct Stripe payment link for any package below.'}
                </p>
              </div>
              {!hasAnyStripePaymentLink() && (
                <a
                  href={buildPaymentRequestMailto(PRICING_SPECIAL.projectTypeValue)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors whitespace-nowrap shrink-0"
                >
                  <CreditCard className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Request Payment Link</span>
                </a>
              )}
            </div>

            {/* Custom Package Note */}
            <div className="p-6 rounded-lg bg-[#F3F5F7] border border-[#DCE3EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#102A43]">
                  Need a custom walkthrough or ongoing volume rate?
                </h3>
                <p className="text-sm text-[#202B35]/80">
                  We prepare tailored quotes for full property walkthroughs, commercial assets,
                  and recurring brokerage partnerships.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectPackage('Custom Editing Packages')}
                className="px-5 py-2.5 text-sm font-semibold text-[#102A43] bg-white border border-[#DCE3EA] rounded-md hover:border-[#102A43] transition-colors whitespace-nowrap shrink-0"
              >
                Request Custom Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      <CtaSection onStartProject={onStartProject} />

      {/* Full-Size Rate Card Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-size 2027 Launch Pricing rate card"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F33]/90 backdrop-blur-sm p-4 sm:p-8"
        >
          <div className="relative max-h-[92vh] max-w-3xl w-full flex flex-col items-center">
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-size pricing image"
              className="self-end mb-3 w-10 h-10 inline-flex items-center justify-center rounded-md bg-white text-[#102A43] hover:bg-[#F3F5F7] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={PRICING_SHEET_IMAGE}
              alt="HarborLine Visuals 2027 Launch Pricing sheet"
              className="max-h-[82vh] w-auto rounded-lg shadow-2xl border border-white/15 object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
