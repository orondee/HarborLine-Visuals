import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { PortfolioProject } from '../types/site';
import { formatTimecode, getActiveChapter } from '../utils/portfolio';
import { MediaImage } from './MediaImage';

interface VideoPlayerModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onSelectProject: (direction: 'next' | 'prev') => void;
  onInquireSimilar: (project: PortfolioProject) => void;
}

export function VideoPlayerModal({
  project,
  onClose,
  onSelectProject,
  onInquireSimilar,
}: VideoPlayerModalProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentSec, setCurrentSec] = useState(0);
  const [videoDuration, setVideoDuration] = useState<number | null>(null);
  const [playbackRate, setPlaybackRate] = useState<1 | 1.5>(1);
  const [previewRawLog, setPreviewRawLog] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  // Reset playback state when active project changes
  useEffect(() => {
    if (!project) return;
    setCurrentSec(0);
    setVideoDuration(null);
    setIsPlaying(true);
    setIsMuted(false);
    setPlaybackRate(1);
    setPreviewRawLog(false);
    closeButtonRef.current?.focus();
  }, [project?.id]);

  // Body scroll lock & keyboard shortcuts (Esc to close, Space to toggle play/pause)
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (
        event.key === ' ' &&
        !(event.target instanceof HTMLInputElement) &&
        !(event.target instanceof HTMLButtonElement)
      ) {
        event.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  // Lightweight playback clock for built-in studio showreel preview
  useEffect(() => {
    if (!project || project.videoUrl || !isPlaying) return;

    const timer = window.setInterval(() => {
      setCurrentSec((prev) => {
        const next = prev + 0.25 * playbackRate;
        if (next >= project.durationSec) {
          return 0;
        }
        return next;
      });
    }, 250);

    return () => window.clearInterval(timer);
  }, [project, isPlaying, playbackRate]);

  // Sync HTML5 video if a direct client videoUrl is supplied
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || !project?.videoUrl) return;
    videoEl.playbackRate = playbackRate;
    videoEl.muted = isMuted;
    if (isPlaying) {
      videoEl.play().catch(() => {
        // If browser blocks unmuted autoplay, retry muted so playback still starts smoothly.
        if (!videoEl.muted) {
          videoEl.muted = true;
          setIsMuted(true);
          videoEl.play().catch(() => setIsPlaying(false));
        } else {
          setIsPlaying(false);
        }
      });
    } else {
      videoEl.pause();
    }
  }, [isPlaying, isMuted, playbackRate, project?.id, project?.videoUrl]);

  if (!project) return null;

  const effectiveDuration =
    project.videoUrl && videoDuration && Number.isFinite(videoDuration)
      ? videoDuration
      : project.durationSec;
  const activeChapter = getActiveChapter(project.chapters, currentSec);
  const progressPercent =
    effectiveDuration > 0 ? Math.min(100, (currentSec / effectiveDuration) * 100) : 0;

  const motionClass =
    !isPlaying
      ? ''
      : activeChapter.motionVariant === 'zoom'
      ? 'animate-reel-zoom'
      : activeChapter.motionVariant === 'pan'
      ? 'animate-reel-pan'
      : 'animate-reel-pull';

  const handleSeek = (value: number) => {
    setCurrentSec(value);
    if (videoRef.current && project.videoUrl) {
      videoRef.current.currentTime = value;
    }
  };

  const isVerticalVideo = project.aspectRatio === '9:16' && Boolean(project.videoUrl);

  const modalHeader = (
    <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-3.5 border-b border-[#DCE3EA] bg-white shrink-0">
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-xs text-[#627D98] truncate">
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.location}</span>
          <span aria-hidden="true">·</span>
          <span>{project.deliverable}</span>
        </div>
        <h2
          id="video-modal-title"
          className="text-lg sm:text-xl font-bold text-[#102A43] truncate mt-0.5"
        >
          {project.title}
        </h2>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onSelectProject('prev')}
          aria-label="Previous portfolio video"
          className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#627D98] hover:text-[#102A43] hover:bg-[#F3F5F7] transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onSelectProject('next')}
          aria-label="Next portfolio video"
          className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#627D98] hover:text-[#102A43] hover:bg-[#F3F5F7] transition-colors"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close video player"
          className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#102A43] hover:bg-[#F3F5F7] transition-colors ml-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  const playerControls = (
    <div className="bg-[#0B1F33] border-t border-white/10 px-4 sm:px-6 py-3 shrink-0">
      {/* Timeline Scrubber */}
      <div className="relative flex items-center mb-3">
        <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white transition-[width] duration-150"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <input
          type="range"
          min={0}
          max={Math.max(1, Math.floor(effectiveDuration))}
          step={1}
          value={Math.floor(currentSec)}
          onChange={(e) => handleSeek(Number(e.target.value))}
          aria-label="Seek video timeline"
          className="absolute inset-0 w-full h-5 -top-1.5 opacity-0 cursor-pointer"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-white">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="w-10 h-10 inline-flex items-center justify-center rounded-md bg-white/12 hover:bg-white/20 transition-colors"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 ml-0.5 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              handleSeek(0);
              setIsPlaying(true);
            }}
            aria-label="Restart video"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md bg-white/10 hover:bg-white/20 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono tabular-nums text-[#D9E2EC] ml-1">
            {formatTimecode(currentSec)} / {formatTimecode(effectiveDuration)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {project.videoUrl ? (
            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className="w-10 h-10 inline-flex items-center justify-center rounded-md bg-white/12 hover:bg-white/20 transition-colors"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setPreviewRawLog((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                previewRawLog
                  ? 'bg-white text-[#102A43]'
                  : 'bg-white/12 text-white hover:bg-white/20'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{previewRawLog ? 'Showing Raw LOG' : 'Compare Raw LOG'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setPlaybackRate((prev) => (prev === 1 ? 1.5 : 1))}
            aria-label={`Playback speed ${playbackRate}x`}
            className="px-3 py-2 text-xs font-mono tabular-nums rounded-md bg-white/12 hover:bg-white/20 transition-colors"
          >
            {playbackRate}x
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F33]/88 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className={`relative w-full ${
          isVerticalVideo ? 'max-w-4xl lg:max-w-5xl' : 'max-w-4xl'
        } max-h-[92vh] flex flex-col bg-white rounded-lg overflow-hidden shadow-2xl border border-[#DCE3EA] my-auto`}
      >
        {isVerticalVideo ? (
          <div className="w-full min-w-0 grid grid-cols-1 lg:grid-cols-[400px_minmax(0,1fr)] xl:grid-cols-[430px_minmax(0,1fr)] lg:grid-rows-[auto_1fr] max-h-[92vh] overflow-y-auto lg:overflow-hidden">
            {/* Single Header: top on mobile, top-right on desktop */}
            <div className="order-1 lg:order-none lg:col-start-2 lg:row-start-1 min-w-0">
              {modalHeader}
            </div>

            {/* Tall Unobstructed Vertical Video Stage: second on mobile, full-height left pane on desktop */}
            <div className="order-2 lg:order-none lg:col-start-1 lg:row-start-1 lg:row-span-2 bg-[#0B1F33] flex flex-col min-h-0">
              <div className="relative bg-[#0B1F33] flex items-center justify-center flex-1 min-h-0 overflow-hidden">
                <video
                  key={project.id}
                  ref={videoRef}
                  src={project.videoUrl}
                  playsInline
                  muted={isMuted}
                  onClick={() => setIsPlaying((prev) => !prev)}
                  onLoadedMetadata={(e) => {
                    const dur = e.currentTarget.duration;
                    if (Number.isFinite(dur) && dur > 0) {
                      setVideoDuration(dur);
                    }
                  }}
                  onTimeUpdate={(e) => setCurrentSec(e.currentTarget.currentTime)}
                  onEnded={() => setIsPlaying(false)}
                  className="h-full max-h-[52vh] lg:max-h-[calc(92vh-96px)] w-auto max-w-full aspect-[9/16] object-contain bg-[#0B1F33] cursor-pointer"
                />
              </div>
              {playerControls}
            </div>

            {/* Project Details: third on mobile, bottom-right on desktop */}
            <div className="order-3 lg:order-none lg:col-start-2 lg:row-start-2 min-w-0 p-5 sm:p-7 flex flex-col justify-between gap-6 bg-white lg:overflow-y-auto">
              <div className="space-y-6">
                <p className="text-sm sm:text-base text-[#202B35] leading-relaxed">
                  {project.summary}
                </p>
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#627D98]">Scene Chapters</p>
                  <div className="flex flex-wrap gap-2">
                    {project.chapters.map((chapter) => {
                      const isCurrent = chapter.id === activeChapter.id;
                      return (
                        <button
                          key={chapter.id}
                          type="button"
                          onClick={() => {
                            handleSeek(chapter.startSec);
                            setIsPlaying(true);
                          }}
                          className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                            isCurrent
                              ? 'bg-[#102A43] text-white border-[#102A43]'
                              : 'bg-[#F3F5F7] text-[#202B35] border-[#DCE3EA] hover:border-[#627D98]'
                          }`}
                        >
                          <span className="font-mono tabular-nums opacity-75 mr-1.5">
                            {formatTimecode(chapter.startSec)}
                          </span>
                          {chapter.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="pt-5 border-t border-[#DCE3EA] space-y-2.5">
                  <p className="text-xs font-semibold text-[#627D98]">Post-Production Scope</p>
                  <ul className="space-y-2 text-sm text-[#202B35]">
                    {project.editingHighlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2">
                        <span className="text-[#627D98] mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onInquireSimilar(project)}
                className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors"
              >
                Request a Similar Edit
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Top Modal Header */}
            {modalHeader}


        {/* Cinema Viewport (unobstructed frame) */}
        <div className="relative bg-[#0B1F33] aspect-video max-h-[48vh] w-full overflow-hidden shrink-0">
          {project.videoUrl ? (
            <video
              key={project.id}
              ref={videoRef}
              src={project.videoUrl}
              playsInline
              muted={isMuted}
              onClick={() => setIsPlaying((prev) => !prev)}
              onLoadedMetadata={(e) => {
                const dur = e.currentTarget.duration;
                if (Number.isFinite(dur) && dur > 0) {
                  setVideoDuration(dur);
                }
              }}
              onTimeUpdate={(e) => setCurrentSec(e.currentTarget.currentTime)}
              onEnded={() => setIsPlaying(false)}
              className="w-full h-full object-contain bg-[#0B1F33] cursor-pointer"
            />
          ) : (
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
              <div
                key={activeChapter.id}
                className={`relative h-full overflow-hidden transition-all duration-500 ${
                  project.aspectRatio === '9:16'
                    ? 'aspect-[9/16] max-h-full shadow-2xl border-x border-white/15'
                    : 'w-full'
                }`}
              >
                <MediaImage
                  src={activeChapter.image}
                  alt={`${project.title} — ${activeChapter.label}`}
                  loading="eager"
                  className={`w-full h-full object-cover transition-[filter] duration-300 ${motionClass}`}
                  fallbackTitle={project.title}
                />
                {previewRawLog && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#627D98]/28 backdrop-saturate-50 pointer-events-none"
                    style={{ filter: 'contrast(0.75) brightness(1.06)' }}
                  />
                )}
              </div>

              {/* Subtle Top-Left Scene Info Overlay */}
              <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between gap-4">
                <div className="bg-[#0B1F33]/75 backdrop-blur-sm px-3.5 py-2 rounded-sm text-xs text-white">
                  <span className="font-semibold">{activeChapter.label}</span>
                  <span className="mx-2 text-white/40" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#BCCCDC]">{activeChapter.cameraNote}</span>
                </div>
                <div className="hidden sm:block bg-[#0B1F33]/75 backdrop-blur-sm px-3 py-1.5 rounded-sm text-xs font-mono text-[#BCCCDC]">
                  {previewRawLog ? 'RAW LOG PREVIEW' : 'HARBORLINE GRADE'}
                </div>
              </div>

              {/* Click-to-pause center trigger */}
              {!isPlaying && (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Resume video playback"
                  className="absolute inset-0 flex items-center justify-center bg-[#0B1F33]/30 transition-colors hover:bg-[#0B1F33]/40"
                >
                  <span className="w-16 h-16 rounded-full bg-white text-[#102A43] flex items-center justify-center shadow-xl">
                    <Play className="w-6 h-6 ml-0.5 fill-current" />
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Dedicated Player Controls Bar (below video so no video text is covered) */}
        {playerControls}

        {/* Chapters & Project Details */}
        <div className="p-5 sm:p-6 bg-white grid grid-cols-1 lg:grid-cols-12 gap-5 overflow-y-auto">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-sm text-[#202B35] leading-relaxed">{project.summary}</p>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#627D98]">Scene Chapters</p>
              <div className="flex flex-wrap gap-2">
                {project.chapters.map((chapter) => {
                  const isCurrent = chapter.id === activeChapter.id;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => {
                        handleSeek(chapter.startSec);
                        setIsPlaying(true);
                      }}
                      className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                        isCurrent
                          ? 'bg-[#102A43] text-white border-[#102A43]'
                          : 'bg-[#F3F5F7] text-[#202B35] border-[#DCE3EA] hover:border-[#627D98]'
                      }`}
                    >
                      <span className="font-mono tabular-nums opacity-75 mr-1.5">
                        {formatTimecode(chapter.startSec)}
                      </span>
                      {chapter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-[#DCE3EA] lg:pl-6 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#627D98]">Post-Production Scope</p>
              <ul className="space-y-1.5 text-sm text-[#202B35]">
                {project.editingHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2">
                    <span className="text-[#627D98] mt-0.5" aria-hidden="true">
                      —
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onInquireSimilar(project)}
              className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors"
            >
              Request a Similar Edit
            </button>
          </div>
        </div>
          </>
        )}
      </div>
    </div>
  );
}
