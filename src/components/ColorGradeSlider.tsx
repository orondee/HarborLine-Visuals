import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { SITE_IMAGES } from '../data/assets';
import { MediaImage } from './MediaImage';

export function ColorGradeSlider() {
  const [position, setPosition] = useState(52);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-[#627D98]">
        <span>Interactive Finishing Preview</span>
        <span className="font-mono tabular-nums">
          Original Footage ({position}%) / HarborLine Grade ({100 - position}%)
        </span>
      </div>

      <div className="relative w-full aspect-[16/10] overflow-hidden rounded-lg border border-[#DCE3EA] bg-[#102A43] select-none">
        {/* Graded Final Layer (Right / Base) */}
        <MediaImage
          src={SITE_IMAGES.luxuryInterior}
          alt="Final color-graded luxury residence interior by HarborLine Visuals"
          className="absolute inset-0 w-full h-full object-cover"
          fallbackTitle="HarborLine Final Grade"
        />

        {/* Raw Camera LOG Layer (Left / Clipped) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <MediaImage
            src={SITE_IMAGES.luxuryInterior}
            alt="Original unedited phone or camera footage before HarborLine editing"
            className="absolute inset-0 w-full h-full object-cover contrast-[0.74] brightness-[1.08] saturate-[0.55]"
            fallbackTitle="Original Footage"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#627D98]/14 pointer-events-none"
          />
        </div>

        {/* Clean Corner Labels (unboxed measured scrim, no pills) */}
        <div className="pointer-events-none absolute top-4 left-4 bg-[#0B1F33]/78 backdrop-blur-[2px] px-3 py-1.5 text-xs font-medium text-white rounded-sm">
          Original Footage
        </div>
        <div className="pointer-events-none absolute top-4 right-4 bg-[#102A43]/88 backdrop-blur-[2px] px-3 py-1.5 text-xs font-medium text-[#F0D589] rounded-sm border border-[#E5C15C]/30">
          HarborLine Grade
        </div>

        {/* Vertical Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-white shadow-sm"
          style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-[#102A43] shadow-lg flex items-center justify-center ring-2 ring-[#E5C15C]/70">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>

        {/* Accessible Range Input Covering Full Frame */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare original phone or camera footage with HarborLine Visuals color grading"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>

      <p className="text-xs text-[#627D98] leading-relaxed">
        Drag the divider to compare unedited phone or camera footage against balanced architectural
        highlights, natural travertine tones, and controlled window exposure.
      </p>
    </div>
  );
}
