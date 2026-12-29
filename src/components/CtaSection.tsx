import { ArrowRight } from 'lucide-react';
import { INQUIRIES_OPEN, LAUNCH_DATE_LABEL } from '../config/launch';
import { SERVICE_REGION_SHORT } from '../data/location';

interface CtaSectionProps {
  onStartProject: () => void;
}

export function CtaSection({ onStartProject }: CtaSectionProps) {
  return (
    <section className="bg-[#102A43] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <p className="text-sm font-medium text-[#BCCCDC] tracking-wide">
            {INQUIRIES_OPEN
              ? SERVICE_REGION_SHORT
              : `Launching ${LAUNCH_DATE_LABEL} · ${SERVICE_REGION_SHORT}`}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[2.625rem] font-bold tracking-tight text-white leading-[1.15]">
            Ready to Make Your Listings Stand Out?
          </h2>
          <p className="text-base sm:text-lg text-[#D9E2EC] leading-relaxed max-w-2xl mx-auto">
            Let&apos;s transform your listing photos, phone clips, and camera footage into
            professional real estate content—crafted locally in Southeastern NC and delivered
            nationwide.
          </p>
          <div className="pt-2 flex justify-center">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#102A43] bg-white rounded-md hover:bg-[#F3F5F7] transition-colors duration-150 whitespace-nowrap"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
