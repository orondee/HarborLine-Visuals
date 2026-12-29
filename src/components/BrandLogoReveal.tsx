import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { BRAND_LOGO_VIDEO } from '../data/assets';

interface BrandLogoRevealProps {
  className?: string;
  eyebrow?: string;
  heading?: string;
  caption?: string;
}

export function BrandLogoReveal({
  className = '',
  eyebrow,
  heading,
  caption,
}: BrandLogoRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!userPausedRef.current) {
            video.play().catch(() => {
              // Browser autoplay restriction; user can start via control button.
            });
          }
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const handleReplay = () => {
    const video = videoRef.current;
    if (!video) return;
    userPausedRef.current = false;
    video.currentTime = 0;
    video.play().catch(() => {});
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && video.paused) {
      userPausedRef.current = false;
      video.play().catch(() => {});
    }
  };

  return (
    <div ref={containerRef} className={`space-y-5 ${className}`}>
      {(eyebrow || heading || caption) && (
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          {eyebrow && (
            <div className="inline-flex items-center gap-2.5">
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B]" />
              <p className="text-sm font-medium text-[#9A7418]">{eyebrow}</p>
              <span aria-hidden="true" className="w-5 h-[1.5px] bg-[#CA9C2B]" />
            </div>
          )}
          {heading && (
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#102A43]">
              {heading}
            </h2>
          )}
          {caption && (
            <p className="text-sm sm:text-base text-[#202B35]/80 leading-relaxed">
              {caption}
            </p>
          )}
        </div>
      )}

      <div className="relative p-2 sm:p-3">
        {/* Subtle camera-viewfinder corner ticks echoing the HarborLine mark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-[#CA9C2B]/70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-[#CA9C2B]/70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-[#CA9C2B]/70"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-[#CA9C2B]/70"
        />
        <div className="rounded-md overflow-hidden bg-[#EAEAEA] aspect-video w-full">
          <video
            ref={videoRef}
            src={`${BRAND_LOGO_VIDEO}#t=0.05`}
            muted={isMuted}
            loop
            playsInline
            preload="metadata"
            aria-label="HarborLine Visuals animated brand logo reveal"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onClick={handleTogglePlay}
            className="w-full h-full object-cover cursor-pointer"
          />
        </div>
      </div>

      {/* Unobtrusive controls placed cleanly below the frame so waves & mark stay clear */}
      <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#627D98]">
        <button
          type="button"
          onClick={handleTogglePlay}
          className="inline-flex items-center gap-1.5 text-[#102A43] hover:text-[#627D98] transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{isPlaying ? 'Pause' : 'Play'}</span>
        </button>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1.5 text-[#102A43] hover:text-[#627D98] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Replay</span>
        </button>

        <button
          type="button"
          onClick={handleToggleMute}
          aria-pressed={!isMuted}
          className="inline-flex items-center gap-1.5 text-[#102A43] hover:text-[#627D98] transition-colors"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
        </button>
      </div>
    </div>
  );
}
