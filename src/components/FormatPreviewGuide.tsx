import { useState } from 'react';
import { Monitor, Smartphone, SplitSquareHorizontal } from 'lucide-react';
import { SITE_IMAGES } from '../data/assets';
import { MediaImage } from './MediaImage';

type FormatId = 'vertical' | 'widescreen' | 'mls-pair';

interface FormatSpec {
  id: FormatId;
  tabLabel: string;
  title: string;
  aspectLabel: string;
  platforms: string;
  description: string;
  idealNote: string;
}

const FORMAT_SPECS: FormatSpec[] = [
  {
    id: 'vertical',
    tabLabel: '9:16 Vertical Reel',
    title: 'Built for Mobile Feeds & Scroll-Stopping Reach',
    aspectLabel: '9:16 Portrait · 1080 × 1920',
    platforms: 'Instagram Reels · TikTok · YouTube Shorts',
    description:
      'Framing, captions, and closing slates stay cleanly inside social safe zones so nothing is covered by app buttons or profile handles.',
    idealNote: 'Included with First-Time Special ($60), Standard Reel ($80), and Bundles.',
  },
  {
    id: 'widescreen',
    tabLabel: '16:9 Widescreen Film',
    title: 'Cinematic Horizontal Walkthroughs for Big Screens',
    aspectLabel: '16:9 Landscape · 4K / 1080p',
    platforms: 'YouTube · Brokerage Websites · Property Pages',
    description:
      'Expansive room-to-room framing gives buyers a calm, architectural sense of scale, light, and flow on desktops, tablets, and TVs.',
    idealNote: 'Quoted per property for Standard & Luxury Walkthrough edits.',
  },
  {
    id: 'mls-pair',
    tabLabel: 'Branded & MLS-Safe',
    title: 'Two Ready-to-Post Exports From One Edit',
    aspectLabel: 'Dual Delivery · ×2 Final Files',
    platforms: 'Social Marketing + MLS & Zillow',
    description:
      'Get one version displaying your logo, contact info, and call-to-action for social media alongside a clean unbranded cut with no text, logos, or contact info ready for MLS and Zillow.',
    idealNote: 'Available as Branded & Unbranded Versions ($90).',
  },
];

export function FormatPreviewGuide() {
  const [activeId, setActiveId] = useState<FormatId>('vertical');
  const activeSpec = FORMAT_SPECS.find((item) => item.id === activeId) ?? FORMAT_SPECS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
      {/* Left: Interactive Selector & Editorial Explanation */}
      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B] shrink-0" />
            <p className="text-sm font-medium text-[#9A7418]">Delivery Formats</p>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
            Framed for Every Screen Where Buyers Watch.
          </h2>
          <p className="text-sm sm:text-base text-[#202B35]/80 leading-relaxed">
            Toggle below to preview how we frame and deliver your finished property video
            for mobile feeds, widescreen listings, and MLS compliance.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Preview video delivery formats"
          className="flex flex-col gap-2"
        >
          {FORMAT_SPECS.map((spec) => {
            const selected = spec.id === activeId;
            const Icon =
              spec.id === 'vertical'
                ? Smartphone
                : spec.id === 'widescreen'
                ? Monitor
                : SplitSquareHorizontal;
            return (
              <button
                key={spec.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(spec.id)}
                className={`w-full text-left px-4 py-3.5 rounded-lg border flex items-center gap-3.5 transition-all ${
                  selected
                    ? 'bg-[#102A43] text-white border-[#102A43] border-l-4 border-l-[#E5C15C] shadow-sm'
                    : 'bg-white text-[#102A43] border-[#DCE3EA] hover:border-[#627D98] hover:bg-[#F3F5F7]'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${selected ? 'text-[#F0D589]' : 'text-[#627D98]'}`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block text-sm font-semibold">{spec.tabLabel}</span>
                  <span
                    className={`block text-[11px] font-mono tabular-nums ${
                      selected ? 'text-[#D9E2EC]' : 'text-[#627D98]'
                    }`}
                  >
                    {spec.aspectLabel}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="pt-4 border-t border-[#DCE3EA] space-y-1.5 text-xs sm:text-sm">
          <p className="font-semibold text-[#102A43]">{activeSpec.title}</p>
          <p className="text-[#202B35]/80 leading-relaxed">{activeSpec.description}</p>
          <p className="text-xs text-[#9A7418] font-medium pt-1">{activeSpec.idealNote}</p>
        </div>
      </div>

      {/* Right: Visual Framing Stage */}
      <div className="lg:col-span-7">
        <div className="relative rounded-xl bg-[#0B1F33] border border-[#102A43] p-6 sm:p-10 min-h-[380px] sm:min-h-[430px] flex flex-col items-center justify-center gap-5 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(229,193,92,0.12),transparent_70%)]"
          />

          {/* Subtle camera-viewfinder corner ticks matching BrandLogoReveal */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 w-5 h-5 border-t-2 border-l-2 border-[#E5C15C]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 w-5 h-5 border-t-2 border-r-2 border-[#E5C15C]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 w-5 h-5 border-b-2 border-l-2 border-[#E5C15C]/55"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 w-5 h-5 border-b-2 border-r-2 border-[#E5C15C]/55"
          />

          {activeId === 'vertical' && (
            <div className="relative w-[190px] sm:w-[210px] aspect-[9/16] rounded-xl overflow-hidden border-2 border-white/25 shadow-2xl bg-[#102A43]">
              <MediaImage
                src={SITE_IMAGES.penthouseReel}
                alt="Vertical 9:16 real estate reel safe-zone framing preview"
                className="w-full h-full object-cover"
                fallbackTitle="9:16 Vertical Preview"
              />
              {/* Safe-zone guide */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-3 top-8 bottom-12 border border-dashed border-[#E5C15C]/70 rounded-sm"
              />
              <div className="pointer-events-none absolute top-2.5 inset-x-0 text-center">
                <span className="inline-block bg-[#0B1F33]/80 px-2 py-0.5 text-[10px] font-mono text-[#F0D589] rounded-sm">
                  TITLE SAFE ZONE
                </span>
              </div>
              <div className="pointer-events-none absolute bottom-3 inset-x-3 bg-[#0B1F33]/85 px-2.5 py-1.5 rounded-sm text-center">
                <p className="text-[10px] font-semibold text-white tracking-wide">
                  JUST LISTED · WILMINGTON
                </p>
              </div>
            </div>
          )}

          {activeId === 'widescreen' && (
            <div className="relative w-full max-w-[540px] aspect-video rounded-lg overflow-hidden border-2 border-white/25 shadow-2xl bg-[#102A43]">
              <MediaImage
                src={SITE_IMAGES.heroWaterfront}
                alt="Widescreen 16:9 coastal property walkthrough framing preview"
                className="w-full h-full object-cover"
                fallbackTitle="16:9 Widescreen Preview"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-dashed border-[#E5C15C]/60 rounded-sm"
              />
              <div className="pointer-events-none absolute bottom-6 left-6 bg-[#0B1F33]/85 px-3.5 py-2 rounded-sm border-l-2 border-[#E5C15C]">
                <p className="text-xs font-semibold text-white">Coastal Twilight Walkthrough</p>
                <p className="text-[10px] font-mono text-[#D9E2EC]">16:9 · 4K / 1080p MASTER</p>
              </div>
            </div>
          )}

          {activeId === 'mls-pair' && (
            <div className="relative w-full grid grid-cols-2 gap-4 sm:gap-6 max-w-[460px]">
              <div className="space-y-2 text-center">
                <div className="relative aspect-[9/16] rounded-lg overflow-hidden border-2 border-[#E5C15C]/70 shadow-xl bg-[#102A43]">
                  <MediaImage
                    src={SITE_IMAGES.luxuryInterior}
                    alt="Branded social media property cut preview"
                    className="w-full h-full object-cover"
                    fallbackTitle="Branded Cut"
                  />
                  <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 bg-[#0B1F33]/88 px-2 py-1.5 rounded-sm border-t border-[#E5C15C]">
                    <p className="text-[10px] font-bold text-white leading-tight">YOUR LOGO</p>
                    <p className="text-[9px] text-[#F0D589]">Call for Private Tour</p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-[#F0D589]">Branded Cut</p>
                <p className="text-[11px] text-[#D9E2EC]">Social &amp; Ads</p>
              </div>

              <div className="space-y-2 text-center">
                <div className="relative aspect-[9/16] rounded-lg overflow-hidden border-2 border-white/25 shadow-xl bg-[#102A43]">
                  <MediaImage
                    src={SITE_IMAGES.luxuryInterior}
                    alt="Unbranded MLS-compliant property cut preview"
                    className="w-full h-full object-cover"
                    fallbackTitle="MLS-Safe Cut"
                  />
                  <div className="pointer-events-none absolute top-2.5 inset-x-2.5 bg-[#0B1F33]/75 px-2 py-0.5 rounded-sm">
                    <p className="text-[9px] font-mono text-white/90">NO AGENT CONTACT</p>
                  </div>
                </div>
                <p className="text-xs font-semibold text-white">Unbranded Cut</p>
                <p className="text-[11px] text-[#D9E2EC]">MLS-Compliant</p>
              </div>
            </div>
          )}

          <p className="relative text-xs font-mono text-[#BCCCDC] text-center">
            {activeSpec.platforms}
          </p>
        </div>
      </div>
    </div>
  );
}
