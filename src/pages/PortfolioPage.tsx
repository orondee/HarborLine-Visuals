import type { PortfolioProject } from '../types/site';
import { SERVICE_AREA_SUMMARY } from '../data/location';
import { CtaSection } from '../components/CtaSection';
import { PortfolioGrid } from '../components/PortfolioGrid';
import { ScrollReveal } from '../components/ScrollReveal';

interface PortfolioPageProps {
  onOpenProject: (project: PortfolioProject) => void;
  onStartProject: () => void;
}

export function PortfolioPage({ onOpenProject, onStartProject }: PortfolioPageProps) {
  return (
    <div>
      <section className="bg-[#F3F5F7] border-b border-[#DCE3EA] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B] shrink-0" />
              <p className="text-sm font-medium text-[#9A7418]">Screening Room</p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#102A43] leading-[1.1]">
              Our Work Speaks for Itself.
            </h1>
            <p className="text-base sm:text-lg text-[#202B35]/80 leading-relaxed">
              Select any film below to open the interactive screening player, jump between
              edited chapters, and compare original photo or video footage against our final
              architectural color grade.
            </p>
            <p className="text-sm text-[#627D98] leading-relaxed">{SERVICE_AREA_SUMMARY}</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <ScrollReveal className="max-w-7xl mx-auto px-5 sm:px-8">
          <PortfolioGrid onOpenProject={onOpenProject} showHeader={false} />
        </ScrollReveal>
      </section>

      <CtaSection onStartProject={onStartProject} />
    </div>
  );
}
