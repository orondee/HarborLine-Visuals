import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { INQUIRIES_OPEN, LAUNCH_DATE_LABEL } from '../config/launch';
import { BRAND_LOGO_FOOTER_DARK } from '../data/assets';
import { SERVICE_AREA_SUMMARY, SERVICE_REGION_SHORT } from '../data/location';
import type { PageRoute } from '../types/site';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onSelectServiceQuote: (serviceName: string) => void;
}

export function Footer({ onNavigate, onSelectServiceQuote }: FooterProps) {
  const handleLink = (e: React.MouseEvent, page: PageRoute) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="relative bg-[#0B1F33] text-white border-t border-[#E5C15C]/25">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#home"
              onClick={(e) => handleLink(e, 'home')}
              aria-label="HarborLine Visuals — Home"
              className="inline-block hover:opacity-90 transition-opacity"
            >
              <img
                src={BRAND_LOGO_FOOTER_DARK}
                alt="HarborLine Visuals — Real Estate Video"
                className="w-36 h-auto select-none"
                draggable={false}
              />
            </a>
            <p className="text-sm text-[#BCCCDC] leading-relaxed max-w-sm">
              Dedicated real estate video editing studio turning listing photos, phone clips,
              and camera footage into polished property films. {SERVICE_AREA_SUMMARY}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide pb-2 border-b border-[#E5C15C]/20 inline-block">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#BCCCDC]">
              {(
                [
                  ['Home', 'home'],
                  ['Services', 'services'],
                  ['Portfolio', 'portfolio'],
                  ['Pricing', 'pricing'],
                  ['About Us', 'about'],
                  ['Contact', 'contact'],
                ] as [string, PageRoute][]
              ).map(([label, page]) => (
                <li key={page}>
                  <a
                    href={`#${page}`}
                    onClick={(e) => handleLink(e, page)}
                    className="hover:text-[#F0D589] transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide pb-2 border-b border-[#E5C15C]/20 inline-block">
              Editing Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#BCCCDC]">
              {[
                'Standard Property Walkthrough Editing',
                'Luxury Real Estate Video Editing',
                'Social Media Property Reels',
                'Promotional Property Videos',
                'Custom Editing Packages',
              ].map((service) => (
                <li key={service}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceQuote(service)}
                    className="text-left hover:text-[#F0D589] transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide pb-2 border-b border-[#E5C15C]/20 inline-block">
              Studio Inquiries
            </h3>
            <div className="space-y-2.5 text-sm text-[#BCCCDC]">
              <p>
                <a
                  href="mailto:harborlinevisuals@gmail.com"
                  className="text-white hover:text-[#F0D589] hover:underline underline-offset-4 transition-colors"
                >
                  harborlinevisuals@gmail.com
                </a>
              </p>
              <p className="text-[#9FB3C8]">
                {INQUIRIES_OPEN
                  ? 'Custom quotes tailored to your property scope and delivery schedule.'
                  : `Public launch ${LAUNCH_DATE_LABEL}. Project submissions open on launch day.`}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                {[
                  { label: 'Instagram', href: 'https://instagram.com' },
                  { label: 'YouTube', href: 'https://youtube.com' },
                  { label: 'Vimeo', href: 'https://vimeo.com' },
                  { label: 'LinkedIn', href: 'https://linkedin.com' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#BCCCDC] hover:text-[#F0D589] transition-colors"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9FB3C8]">
          <p>© {new Date().getFullYear()} HarborLine Visuals. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>{SERVICE_REGION_SHORT} · Real Estate Post-Production</p>
            <span aria-hidden="true" className="hidden sm:inline opacity-40">
              ·
            </span>
            <a
              href="#inbox"
              onClick={(e) => handleLink(e, 'inbox')}
              className="hover:text-[#F0D589] transition-colors"
            >
              Studio Inbox
            </a>
            <span aria-hidden="true" className="hidden sm:inline opacity-40">
              ·
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 hover:text-[#F0D589] transition-colors whitespace-nowrap"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3 h-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
