import { useState } from 'react';
import { Play } from 'lucide-react';
import { VERTICAL_REEL_BACKDROP } from '../data/assets';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_PROJECTS } from '../data/portfolio';
import type { PortfolioCategory, PortfolioProject } from '../types/site';
import {
  filterPortfolioProjects,
  formatTimecode,
  getCategoryCounts,
} from '../utils/portfolio';
import { MediaImage } from './MediaImage';

interface PortfolioGridProps {
  onOpenProject: (project: PortfolioProject) => void;
  showHeader?: boolean;
}

export function PortfolioGrid({ onOpenProject, showHeader = true }: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<PortfolioCategory>('All');
  const filteredProjects = filterPortfolioProjects(PORTFOLIO_PROJECTS, selectedCategory);
  const categoryCounts = getCategoryCounts(PORTFOLIO_PROJECTS, PORTFOLIO_CATEGORIES);

  return (
    <div className="space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        {showHeader && (
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B] shrink-0" />
              <p className="text-sm font-medium text-[#9A7418]">Selected Showcase</p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              Our Work Speaks for Itself.
            </h2>
            <p className="text-base text-[#202B35]/80 leading-relaxed">
              Explore curated real estate edits spanning modern residential listings,
              waterfront architecture, and vertical social reels.
            </p>
          </div>
        )}

        {/* Interactive Category Filter Controls */}
        <div
          role="group"
          aria-label="Filter portfolio by category"
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F5F7] rounded-lg border border-[#DCE3EA]"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#102A43] text-white shadow-xs'
                    : 'text-[#202B35] hover:text-[#102A43] hover:bg-white/70'
                }`}
              >
                {category}
                <span className="ml-1.5 font-mono tabular-nums opacity-70">
                  {categoryCounts[category]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Bento Video Grid */}
      <div
        data-testid="portfolio-grid"
        className="grid grid-cols-1 md:grid-cols-6 gap-7"
      >
        {filteredProjects.map((project, index) => {
          const isFeaturedSlot = selectedCategory === 'All' && index < 2;
          const isWideFeatureRow =
            selectedCategory === 'All' && filteredProjects.length === 3 && index === 2;
          const colSpanClass = isFeaturedSlot
            ? 'md:col-span-3'
            : isWideFeatureRow
            ? 'md:col-span-6'
            : selectedCategory === 'All'
            ? 'md:col-span-2'
            : filteredProjects.length === 1
            ? 'md:col-span-6 lg:col-span-4'
            : 'md:col-span-3';

          const isVerticalVideo = project.aspectRatio === '9:16' && Boolean(project.videoUrl);

          return (
            <article
              key={project.id}
              className={`${colSpanClass} group flex flex-col ${
                isVerticalVideo || isWideFeatureRow ? 'lg:flex-row' : ''
              } bg-white rounded-lg overflow-hidden border border-[#DCE3EA] transition-all duration-200 hover:border-[#627D98] hover:shadow-md`}
            >
              {/* Video Thumbnail Trigger */}
              <button
                type="button"
                onClick={() => onOpenProject(project)}
                aria-label={`Play video: ${project.title}`}
                className={`relative block overflow-hidden bg-[#0B1F33] text-left focus-visible:outline-offset-[-2px] ${
                  isVerticalVideo
                    ? 'w-full aspect-video lg:aspect-auto lg:w-[270px] xl:w-[294px] lg:shrink-0 lg:self-stretch'
                    : isWideFeatureRow
                    ? 'w-full aspect-video lg:w-[60%] lg:shrink-0'
                    : 'w-full aspect-video'
                }`}
              >
                {project.videoUrl ? (
                  <>
                    {isVerticalVideo && (
                      <img
                        src={VERTICAL_REEL_BACKDROP}
                        alt=""
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full object-cover scale-105 opacity-90 lg:hidden"
                      />
                    )}
                    <video
                      src={`${project.videoUrl}#t=1`}
                      preload="metadata"
                      muted
                      playsInline
                      aria-hidden="true"
                      className={`relative z-10 w-full h-full ${
                        isVerticalVideo
                          ? 'object-contain lg:object-cover lg:object-center'
                          : 'object-contain bg-[#0B1F33]'
                      } transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
                    />
                  </>
                ) : (
                  <MediaImage
                    src={project.thumbnail}
                    alt={`${project.title} — ${project.category} real estate video thumbnail`}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    fallbackTitle={project.title}
                  />
                )}

                {/* Measured Dark Scrim for Play Button & Duration Contrast */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 z-20 bg-gradient-to-t from-[#0B1F33]/75 via-[#0B1F33]/15 to-transparent transition-opacity duration-200 group-hover:from-[#0B1F33]/85"
                />

                {/* Centered Play Control */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 z-20 flex items-center justify-center"
                >
                  <span className="w-14 h-14 rounded-full bg-white/95 text-[#102A43] flex items-center justify-center shadow-lg transition-all duration-200 group-hover:scale-105 group-hover:ring-2 group-hover:ring-[#E5C15C] group-hover:ring-offset-2 group-hover:ring-offset-[#0B1F33]/40">
                    <Play className="w-5 h-5 ml-0.5 fill-current" />
                  </span>
                </span>

                {/* Bottom Unboxed Timecode & Format */}
                <div className="absolute bottom-3.5 left-4 right-4 z-20 flex items-center justify-between text-xs text-white/95">
                  <span className="font-medium truncate">{project.deliverable}</span>
                  <span className="font-mono tabular-nums shrink-0 ml-3">
                    {formatTimecode(project.durationSec)}
                  </span>
                </div>
              </button>

              {/* Card Editorial Info */}
              <div className="p-5 sm:p-6 lg:p-7 flex flex-col flex-1 justify-between gap-5 min-w-0">
                <div className={isVerticalVideo || isWideFeatureRow ? 'space-y-3.5' : 'space-y-2'}>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#627D98]">
                    <span className="text-[#9A7418] font-medium">{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{project.aspectRatio}</span>
                  </div>
                  <h3
                    className={`font-bold text-[#102A43] tracking-tight ${
                      isWideFeatureRow ? 'text-xl sm:text-2xl' : 'text-lg'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p
                    className={`text-sm text-[#202B35]/80 leading-relaxed ${
                      isVerticalVideo || isWideFeatureRow
                        ? 'lg:line-clamp-none line-clamp-2'
                        : 'line-clamp-2'
                    }`}
                  >
                    {project.summary}
                  </p>

                  {(isWideFeatureRow || isVerticalVideo) && project.editingHighlights.length > 0 && (
                    <ul className="hidden lg:block pt-3 border-t border-[#F3F5F7] space-y-2 text-xs text-[#202B35]/85">
                      {project.editingHighlights.slice(0, isWideFeatureRow ? 4 : 3).map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="text-[#CA9C2B] shrink-0 select-none" aria-hidden="true">
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-3 border-t border-[#F3F5F7] flex items-center justify-between text-xs">
                  <span className="text-[#627D98]">{project.clientType}</span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(project)}
                    className="font-semibold text-[#102A43] hover:text-[#9A7418] transition-colors whitespace-nowrap"
                  >
                    Watch Film
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
