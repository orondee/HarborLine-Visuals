import { ArrowRight } from 'lucide-react';
import { SERVICE_AREA_SUMMARY } from '../data/location';
import { DETAILED_SERVICES, WORKFLOW_STEPS } from '../data/services';
import { CtaSection } from '../components/CtaSection';
import { FormatPreviewGuide } from '../components/FormatPreviewGuide';
import { MediaImage } from '../components/MediaImage';
import { ScrollReveal } from '../components/ScrollReveal';

interface ServicesPageProps {
  onInquireService: (projectType: string) => void;
  onStartProject: () => void;
}

export function ServicesPage({ onInquireService, onStartProject }: ServicesPageProps) {
  return (
    <div>
      {/* Editorial Services Header */}
      <section className="bg-[#F3F5F7] border-b border-[#DCE3EA] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B] shrink-0" />
              <p className="text-sm font-medium text-[#9A7418]">Post-Production Services</p>
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#102A43] leading-[1.1]">
              Tailored Real Estate Video Editing for Every Listing.
            </h1>
            <p className="text-base sm:text-lg text-[#202B35]/80 leading-relaxed">
              Whether you shoot on a phone or a full camera package, every property and brand
              is distinct. We quote each project based on your photo and video scope, creative
              direction, and delivery schedule—so you only invest in the exact finishing your
              listing requires.
            </p>
            <p className="text-sm text-[#627D98] leading-relaxed">{SERVICE_AREA_SUMMARY}</p>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 divide-y divide-[#DCE3EA]">
          {DETAILED_SERVICES.map((service, index) => {
            const imageFirst = index % 2 === 0;
            return (
              <ScrollReveal
                key={service.id}
                delayMs={index * 60}
                className="py-14 lg:py-20 first:pt-0 last:pb-0"
              >
                <article
                  id={service.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
                >
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-6 ${
                      imageFirst ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="group h-full min-h-[280px] lg:min-h-[380px] rounded-lg overflow-hidden border border-[#DCE3EA] bg-[#102A43]">
                      <MediaImage
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        fallbackTitle={service.title}
                      />
                    </div>
                  </div>

                  {/* Editorial Detail Column */}
                  <div
                    className={`lg:col-span-6 flex flex-col justify-between gap-8 ${
                      imageFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <span className="text-xs font-mono font-semibold text-[#9A7418] tabular-nums">
                          {service.index} · Custom Quote
                        </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#102A43] tracking-tight">
                        {service.title}
                      </h2>
                      <p className="text-sm font-medium text-[#627D98]">{service.subtitle}</p>
                    </div>

                    <p className="text-base text-[#202B35]/85 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-2.5 pt-2">
                      <h3 className="text-xs font-semibold text-[#102A43]">
                        Included Post-Production Deliverables
                      </h3>
                      <ul className="space-y-2 text-sm text-[#202B35]">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="text-[#CA9C2B] select-none" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#F3F5F7] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="font-semibold text-[#102A43] mb-1">Ideal For</p>
                        <p className="text-[#627D98] leading-relaxed">{service.idealFor}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-[#102A43] mb-1">Scheduling &amp; Scope</p>
                        <p className="text-[#627D98] leading-relaxed">
                          {service.turnaroundNote}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => onInquireService(service.projectTypeValue)}
                      className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors whitespace-nowrap"
                    >
                      <span>Request a Custom Quote</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* Interactive Delivery Format Visual Guide */}
      <section className="bg-[#F3F5F7] border-t border-[#DCE3EA] py-20 lg:py-24">
        <ScrollReveal className="max-w-7xl mx-auto px-5 sm:px-8">
          <FormatPreviewGuide />
        </ScrollReveal>
      </section>

      {/* How It Works Editorial Band */}
      <section className="bg-white border-t border-[#DCE3EA] py-20 lg:py-24">
        <ScrollReveal className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B] shrink-0" />
              <p className="text-sm font-medium text-[#9A7418]">How We Work</p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              A Streamlined Post-Production Workflow.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WORKFLOW_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative bg-white p-7 rounded-lg border border-[#DCE3EA] transition-colors hover:border-[#CA9C2B]/60 space-y-3"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-7 top-[-1px] w-8 h-[1.5px] bg-[#CA9C2B]"
                />
                <span className="text-xs font-mono font-semibold text-[#9A7418] tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#102A43] tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#202B35]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      <CtaSection onStartProject={onStartProject} />
    </div>
  );
}
