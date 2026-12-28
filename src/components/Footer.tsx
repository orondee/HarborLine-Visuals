import { ArrowUpRight } from 'lucide-react';
import { INQUIRIES_OPEN, LAUNCH_DATE_LABEL } from '../config/launch';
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
    <footer className="bg-[#0B1F33] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleLink(e, 'home')}
              className="inline-flex items-center gap-2.5 text-white font-bold text-lg tracking-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="2"
                  y="3"
                  width="20"
                  height="18"
                  rx="2"
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                />
                <line x1="2" y1="15.5" x2="22" y2="15.5" stroke="#9FB3C8" strokeWidth="1.5" />
                <path d="M9.5 7.5L15 10.5L9.5 13.5V7.5Z" fill="#FFFFFF" />
              </svg>
              <span>HarborLine Visuals</span>
            </a>
            <p className="text-sm text-[#BCCCDC] leading-relaxed max-w-sm">
              Dedicated real estate video editing studio turning listing photos, phone clips,
              and camera footage into polished property films for agents, photographers, and
              brokerages.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#BCCCDC]">
              {(
                [
                  ['Home', 'home'],
                  ['Services', 'services'],
                  ['Portfolio', 'portfolio'],
                  ['Pricing', 'pricing'],
                  ['About Us', 'about'],
                  ['Contact', 'contact'],
                  ['Studio Inbox', 'inbox'],
                ] as [string, PageRoute][]
              ).map(([label, page]) => (
                <li key={page}>
                  <a
                    href={`#${page}`}
                    onClick={(e) => handleLink(e, page)}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide">Editing Services</h3>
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
                    className="text-left hover:text-white transition-colors"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white tracking-wide">Studio Inquiries</h3>
            <div className="space-y-2.5 text-sm text-[#BCCCDC]">
              <p>
                <a
                  href="mailto:harborlinevisuals@gmail.com"
                  className="text-white hover:underline underline-offset-4"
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
                    className="inline-flex items-center gap-1 text-[#BCCCDC] hover:text-white transition-colors"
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
          <p>Real Estate Post-Production &amp; Architectural Visual Storytelling</p>
        </div>
      </div>
    </footer>
  );
}
