import { useState } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { INQUIRIES_OPEN, LAUNCH_DATE_LABEL } from '../config/launch';
import { SITE_IMAGES } from '../data/assets';
import {
  LOCAL_COMMUNITIES_TEXT,
  SERVICE_REGION_SHORT,
} from '../data/location';
import { HOME_SERVICE_PREVIEWS, WHY_CHOOSE_BENEFITS } from '../data/services';
import type { PageRoute, PortfolioProject } from '../types/site';
import { BrandLogoReveal } from '../components/BrandLogoReveal';
import { ColorGradeSlider } from '../components/ColorGradeSlider';
import { CtaSection } from '../components/CtaSection';
import { MediaImage } from '../components/MediaImage';
import { PortfolioGrid } from '../components/PortfolioGrid';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenProject: (project: PortfolioProject) => void;
  onInquireService: (projectType: string) => void;
}

export function HomePage({
  onNavigate,
  onOpenProject,
  onInquireService,
}: HomePageProps) {
  const [ambientMotionActive, setAmbientMotionActive] = useState(true);

  const scrollToPortfolio = () => {
    const el = document.getElementById('home-portfolio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      onNavigate('portfolio');
    }
  };

  return (
    <div>
      {/* 1. Full-Width Cinematic Hero */}
      <section className="relative overflow-hidden bg-[#0B1F33] text-white min-h-[600px] lg:min-h-[720px] flex items-center">
        {/* Background Cinematic Architectural Frame */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <MediaImage
            src={SITE_IMAGES.heroWaterfront}
            alt="Luxury coastal glass estate illuminated at twilight overlooking calm navy waters"
            loading="eager"
            className={`w-full h-full object-cover object-center ${
              ambientMotionActive ? 'animate-hero-drift' : ''
            }`}
            fallbackTitle="HarborLine Visuals"
          />
          {/* Measured deep-navy contrast scrim for WCAG AAA legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F33]/92 via-[#102A43]/72 to-[#102A43]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F33]/80 via-transparent to-[#0B1F33]/25" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-24 lg:py-32 w-full">
          <div className="max-w-2xl space-y-6 animate-hero-enter">
            <p className="text-sm font-medium text-[#BCCCDC] tracking-wide">
              {INQUIRIES_OPEN
                ? `HarborLine Visuals · ${SERVICE_REGION_SHORT}`
                : `HarborLine Visuals · ${SERVICE_REGION_SHORT} · Launching ${LAUNCH_DATE_LABEL}`}
            </p>

            <div className="space-y-3.5">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.625rem] font-bold tracking-tight text-white leading-[1.08]">
                Elevate Every Property. Capture Every Detail.
              </h1>
              <p className="text-lg sm:text-xl italic font-medium text-[#E6EEF5] tracking-wide">
                &ldquo;Making luxury look effortless.&rdquo;
              </p>
            </div>

            <p className="text-base sm:text-lg text-[#D9E2EC] leading-relaxed max-w-xl">
              Professional real estate video editing that transforms listing photos, phone
              clips, and camera footage into cinematic experiences. Helping real estate
              professionals make every listing stand out.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToPortfolio}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-semibold text-[#102A43] bg-white rounded-md hover:bg-[#F3F5F7] transition-colors duration-150 whitespace-nowrap"
              >
                <span>View Our Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-semibold text-white bg-white/10 border border-white/35 rounded-md hover:bg-white/20 transition-colors duration-150 whitespace-nowrap"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>

        {/* Subtle Ambient Motion Toggle */}
        <div className="absolute bottom-5 right-5 sm:right-8 z-10">
          <button
            type="button"
            onClick={() => setAmbientMotionActive((prev) => !prev)}
            aria-label={
              ambientMotionActive
                ? 'Pause background camera motion'
                : 'Play background camera motion'
            }
            className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-[#0B1F33]/70 hover:bg-[#0B1F33]/90 border border-white/15 text-xs text-[#D9E2EC] transition-colors"
          >
            {ambientMotionActive ? (
              <Pause className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {ambientMotionActive ? 'Pause Reel Motion' : 'Play Reel Motion'}
            </span>
          </button>
        </div>
      </section>

      {/* Quiet Discipline Strip below Hero */}
      <div className="bg-[#F3F5F7] border-b border-[#DCE3EA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm text-[#202B35]">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[#627D98] tabular-nums">01</span>
              <span className="font-medium">Phone &amp; Camera Footage Editing</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[#627D98] tabular-nums">02</span>
              <span className="font-medium">Architectural Color Grading</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[#627D98] tabular-nums">03</span>
              <span className="font-medium">Vertical Social Media Reels</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[#627D98] tabular-nums">04</span>
              <span className="font-medium">24–72 Hour Turnaround</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Services Preview Section */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#627D98]">Our Capabilities</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
                Professional Editing. Exceptional Presentation.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#102A43] hover:text-[#627D98] transition-colors whitespace-nowrap self-start md:self-auto"
            >
              <span>View All Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {HOME_SERVICE_PREVIEWS.map((service) => (
              <article
                key={service.id}
                className="group flex flex-col bg-white rounded-lg overflow-hidden border border-[#DCE3EA] transition-all duration-200 hover:-translate-y-1 hover:border-[#627D98] hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#102A43]">
                  <MediaImage
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    fallbackTitle={service.title}
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-[#627D98] tabular-nums">
                        {service.index}
                      </span>
                      <h3 className="text-xl font-bold text-[#102A43] tracking-tight">
                        {service.title}
                      </h3>
                    </div>

                    <p className="text-sm text-[#202B35]/80 leading-relaxed">
                      {service.shortDescription}
                    </p>

                    <ul className="space-y-2 pt-2 border-t border-[#F3F5F7] text-sm text-[#202B35]">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <span className="text-[#627D98] select-none" aria-hidden="true">
                            —
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onInquireService(service.projectTypeValue)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#102A43] hover:text-[#627D98] transition-colors"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="text-xs font-medium text-[#627D98] hover:text-[#102A43] transition-colors"
                    >
                      Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Portfolio Showcase Section */}
      <section
        id="home-portfolio"
        className="bg-[#F3F5F7] py-20 lg:py-28 border-y border-[#DCE3EA]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <PortfolioGrid onOpenProject={onOpenProject} />
        </div>
      </section>

      {/* 4. Why Choose HarborLine Visuals? */}
      <section className="bg-white py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column: Statement + Interactive Raw vs. Graded Proof */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <p className="text-sm font-medium text-[#627D98]">The HarborLine Standard</p>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
                  Why Choose HarborLine Visuals?
                </h2>
                <p className="text-base text-[#202B35]/80 leading-relaxed">
                  Real estate video editing is more than cutting clips to music. Whether we
                  work from phone photos and video or a full camera shoot, we bring
                  architectural discipline, consistent color science, and seamless partner
                  communication.
                </p>
                <p className="text-sm text-[#627D98] leading-relaxed pt-1 border-t border-[#DCE3EA]">
                  <span className="font-semibold text-[#102A43]">
                    {SERVICE_REGION_SHORT}.
                  </span>{' '}
                  Locally rooted serving {LOCAL_COMMUNITIES_TEXT}, with seamless remote
                  delivery nationwide.
                </p>
              </div>

              <ColorGradeSlider />
            </div>

            {/* Right Column: 4 Architectural Benefit Pillars */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 lg:pt-4">
              {WHY_CHOOSE_BENEFITS.map((benefit) => (
                <div
                  key={benefit.title}
                  className="pt-6 border-t border-[#DCE3EA] space-y-3"
                >
                  <span className="text-xs font-mono text-[#627D98] tabular-nums">
                    {benefit.number}
                  </span>
                  <h3 className="text-xl font-bold text-[#102A43] tracking-tight">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-[#202B35]/80 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Signature Animated Brand Reveal */}
      <section className="bg-[#F3F5F7] border-t border-[#DCE3EA] py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <BrandLogoReveal
            eyebrow="HarborLine Visuals"
            heading="Precision, Restraint, and Coastal Clarity."
            caption="Every property film carries the same quiet editorial finish—crafted from your listing photos, phone clips, and camera footage."
          />
        </div>
      </section>

      {/* 6. Dark Navy Call-to-Action Section */}
      <CtaSection onStartProject={() => onNavigate('contact')} />
    </div>
  );
}
