import { ArrowRight } from 'lucide-react';
import { SITE_IMAGES } from '../data/assets';
import { LOCAL_COMMUNITIES, STUDIO_REGION } from '../data/location';
import { BrandLogoReveal } from '../components/BrandLogoReveal';
import { CtaSection } from '../components/CtaSection';
import { MediaImage } from '../components/MediaImage';
import { ScrollReveal } from '../components/ScrollReveal';

interface AboutPageProps {
  onNavigateContact: () => void;
  onNavigatePortfolio: () => void;
}

const STUDIO_STANDARDS = [
  {
    index: '01',
    title: 'Architectural Color Science',
    description:
      'We balance mixed interior lighting, sky tones, wood grain, and natural stone so every room feels authentic, calm, and true to the architect’s vision.',
  },
  {
    index: '02',
    title: 'Deliberate Editorial Pacing',
    description:
      'Rather than rushing through disjointed cuts, we shape spatial continuity so prospective buyers genuinely experience how a property flows.',
  },
  {
    index: '03',
    title: 'Restrained Sound & Music',
    description:
      'Carefully selected instrumental tracks and subtle acoustic layering elevate emotion without distracting from the architecture.',
  },
  {
    index: '04',
    title: 'True Partner Reliability',
    description:
      'Whether you represent one signature estate or film twenty listings a month, we operate as an extension of your brand with clear communication.',
  },
] as const;

export function AboutPage({ onNavigateContact, onNavigatePortfolio }: AboutPageProps) {
  return (
    <div>
      {/* About Hero Introduction */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B] shrink-0" />
                <p className="text-sm font-medium text-[#9A7418]">About HarborLine Visuals</p>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-[#102A43] leading-[1.1]">
                Bringing Properties to Life Through Visual Storytelling.
              </h1>
            </div>
            <div className="lg:col-span-5 space-y-4">
              <p className="text-base text-[#202B35]/85 leading-relaxed">
                HarborLine Visuals is a dedicated real estate video editing studio based in{' '}
                {STUDIO_REGION}. Built for agents, architectural photographers, videographers,
                and brokerages, we serve Wilmington, Burgaw, Wallace, Jacksonville, Surf City, and
                surrounding communities—plus clients nationwide.
              </p>
              <p className="text-base text-[#202B35]/85 leading-relaxed">
                We take listing photos, phone video clips, and drone, gimbal, or cinema
                footage and shape them into polished visual presentations that honor
                architectural craftsmanship and command buyer attention.
              </p>
            </div>
          </div>

          {/* Large Cinematic Property Image */}
          <div className="group rounded-lg overflow-hidden border border-[#DCE3EA] bg-[#102A43] aspect-[16/9] max-h-[600px] w-full">
            <MediaImage
              src={SITE_IMAGES.heroWaterfront}
              alt="Twilight luxury waterfront glass residence showcasing HarborLine Visuals editorial finish"
              loading="eager"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              fallbackTitle="HarborLine Visuals"
            />
          </div>
        </div>
      </section>

      {/* Mission Statement Band */}
      <section className="bg-[#F3F5F7] border-y border-[#DCE3EA] py-20 lg:py-24">
        <ScrollReveal className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-3xl mx-auto bg-white p-3 sm:p-5 rounded-xl border border-[#DCE3EA] shadow-xs">
            <BrandLogoReveal />
          </div>
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B]" />
              <p className="text-sm font-medium text-[#9A7418]">Our Mission</p>
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B]" />
            </div>
            <blockquote className="font-serif italic font-medium text-3xl sm:text-4xl lg:text-[2.625rem] text-[#102A43] leading-[1.2]">
              &ldquo;Our mission is to help real estate professionals elevate their marketing
              through visually compelling video content.&rdquo;
            </blockquote>
            <p className="text-base text-[#202B35]/80 max-w-2xl mx-auto leading-relaxed">
              Every listing represents an owner’s investment and an agent’s reputation. By
              handling the intricate post-production work behind the scenes, we let real estate
              professionals stay focused on clients, listings, and closing deals.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Studio Craft & Approach */}
      <section className="bg-white py-20 lg:py-28">
        <ScrollReveal className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B] shrink-0" />
                <p className="text-sm font-medium text-[#9A7418]">Inside the Edit Suite</p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
                Quiet Precision Behind Every Frame.
              </h2>
              <p className="text-base text-[#202B35]/80 leading-relaxed">
                From boutique residential walkthroughs to multi-million-dollar coastal estates
                and commercial leasing films, our editors combine technical mastery with a
                discerning editorial eye.
              </p>
            </div>

            <div className="group rounded-lg overflow-hidden border border-[#DCE3EA] bg-[#102A43] aspect-[16/10]">
              <MediaImage
                src={SITE_IMAGES.estateCourtyard}
                alt="Twilight coastal estate courtyard and infinity pool reflecting warm interior lighting"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                fallbackTitle="HarborLine Visuals"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onNavigateContact}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors"
              >
                <span>Work With Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onNavigatePortfolio}
                className="inline-flex items-center px-6 py-3 text-sm font-semibold text-[#102A43] border border-[#DCE3EA] rounded-md hover:border-[#627D98] transition-colors"
              >
                Explore Portfolio
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 content-center">
            {STUDIO_STANDARDS.map((item) => (
              <div key={item.index} className="relative pt-6 border-t border-[#DCE3EA] space-y-3">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[-1px] w-8 h-[1.5px] bg-[#CA9C2B]"
                />
                <span className="text-xs font-mono font-semibold text-[#9A7418] tabular-nums">
                  {item.index}
                </span>
                <h3 className="text-xl font-bold text-[#102A43] tracking-tight">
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

      {/* Local Roots & Nationwide Service Area */}
      <section className="bg-[#F3F5F7] border-t border-[#DCE3EA] py-16 lg:py-24">
        <ScrollReveal className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B] shrink-0" />
              <p className="text-sm font-medium text-[#9A7418]">Where We Work</p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Local Roots. Nationwide Reach.
            </h2>
            <p className="text-base text-[#202B35]/80 leading-relaxed">
              Based in {STUDIO_REGION}, we bring responsive editing and direct communication
              to our coastal neighbors and to real estate teams across the entire country.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-white p-7 rounded-lg border border-[#DCE3EA] border-t-2 border-t-[#CA9C2B]/70 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-mono font-semibold text-[#9A7418]">01 · Local</p>
                <h3 className="text-lg font-bold text-[#102A43]">
                  {STUDIO_REGION}
                </h3>
              </div>
              <p className="text-sm text-[#202B35]/80 leading-relaxed">
                Directly supporting local agents, builders, and media teams throughout:
              </p>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#102A43]">
                {LOCAL_COMMUNITIES.map((town) => (
                  <li key={town} className="flex items-center gap-2">
                    <span className="text-[#CA9C2B]" aria-hidden="true">
                      —
                    </span>
                    <span>{town}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white p-7 rounded-lg border border-[#DCE3EA] border-t-2 border-t-[#102A43] space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="space-y-1">
                  <p className="text-xs font-mono font-semibold text-[#9A7418]">02 · Nationwide</p>
                  <h3 className="text-lg font-bold text-[#102A43]">
                    Serving All 50 States
                  </h3>
                </div>
                <p className="text-sm text-[#202B35]/80 leading-relaxed">
                  Share phone clips, listing photos, or camera footage through Drive, iCloud,
                  Dropbox, or WeTransfer from anywhere in the United States. Every edit is
                  completed in-house in Eastern Time with dependable 24–72 hour delivery.
                </p>
              </div>
              <p className="text-xs font-medium text-[#627D98] pt-3 border-t border-[#F3F5F7]">
                Local service you can trust · Built for U.S. brokerages &amp; agents
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <CtaSection onStartProject={onNavigateContact} />
    </div>
  );
}
