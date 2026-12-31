import { ArrowRight } from 'lucide-react';
import { INQUIRIES_OPEN, LAUNCH_DATE_LABEL } from '../config/launch';
import { SERVICE_REGION_SHORT } from '../data/location';
import { LaunchNotifyForm } from './LaunchNotifyForm';

interface CtaSectionProps {
  onStartProject: () => void;
}

export function CtaSection({ onStartProject }: CtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#102A43] text-white border-t border-[#E5C15C]/25">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(229,193,92,0.12),rgba(16,42,67,0)_70%)]"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-3">
            <span aria-hidden="true" className="w-6 h-[1px] bg-[#E5C15C]/70" />
            <p className="text-sm font-medium text-[#E8C872] tracking-wide">
              {INQUIRIES_OPEN
                ? SERVICE_REGION_SHORT
                : `Launching ${LAUNCH_DATE_LABEL} · ${SERVICE_REGION_SHORT}`}
            </p>
            <span aria-hidden="true" className="w-6 h-[1px] bg-[#E5C15C]/70" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.625rem] font-bold tracking-tight text-white leading-[1.15]">
            Ready to Make Your Listings Stand Out?
          </h2>
          <p className="text-base sm:text-lg text-[#D9E2EC] leading-relaxed max-w-2xl mx-auto">
            {INQUIRIES_OPEN
              ? "Let's transform your listing photos, phone clips, and camera footage into professional real estate content—crafted locally in Southeastern NC and delivered nationwide."
              : 'Get notified the moment our editing desk opens for bookings—crafted locally in Southeastern NC and delivered nationwide.'}
          </p>
          {INQUIRIES_OPEN ? (
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold text-[#0B1F33] bg-[#E5C15C] rounded-md shadow-md hover:bg-[#F0D589] hover:shadow-lg transition-all duration-150 whitespace-nowrap"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <div className="pt-2 max-w-xl mx-auto space-y-4">
              <LaunchNotifyForm
                source="cta_banner"
                variant="dark"
                inputId="cta-launch-email"
                buttonLabel="Notify Me"
              />
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#BCCCDC] hover:text-white underline underline-offset-4 transition-colors"
              >
                <span>Preview the quote form &amp; turnaround options</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
