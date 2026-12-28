import { ArrowRight } from 'lucide-react';
import type { PackageDetail } from '../types/site';

interface PackageSummaryCardProps {
  detail: PackageDetail;
  eyebrow?: string;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  testId?: string;
}

export function PackageSummaryCard({
  detail,
  eyebrow = 'Selected Package',
  actionLabel,
  onAction,
  onDismiss,
  testId,
}: PackageSummaryCardProps) {
  return (
    <div
      data-testid={testId}
      className="rounded-lg bg-[#F3F5F7] border border-[#DCE3EA] p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
        <div className="space-y-1">
          <p className="text-[11px] font-semibold tracking-wide text-[#627D98] uppercase">
            {eyebrow}
          </p>
          <h3 className="text-lg font-bold text-[#102A43] tracking-tight">
            {detail.title}
          </h3>
        </div>
        <div className="sm:text-right shrink-0 space-y-0.5">
          <span className="block text-base sm:text-lg font-bold font-mono tabular-nums text-[#102A43]">
            {detail.priceLabel}
          </span>
          {detail.savingsNote && (
            <span className="block text-[11px] font-medium text-[#627D98]">
              {detail.savingsNote}
            </span>
          )}
        </div>
      </div>

      <p className="text-sm text-[#202B35]/85 leading-relaxed">{detail.summary}</p>

      <dl
        className={`grid gap-4 py-3.5 border-y border-[#DCE3EA] text-xs ${
          detail.quantityLabel ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'
        }`}
      >
        {detail.quantityLabel && (
          <div className="space-y-0.5">
            <dt className="text-[#627D98]">Reels</dt>
            <dd className="font-semibold text-[#102A43] font-mono tabular-nums">
              {detail.quantityLabel}
            </dd>
          </div>
        )}
        <div className="space-y-0.5">
          <dt className="text-[#627D98]">Length</dt>
          <dd className="font-semibold text-[#102A43] font-mono tabular-nums">
            {detail.length}
          </dd>
        </div>
        <div className="space-y-0.5">
          <dt className="text-[#627D98]">Format</dt>
          <dd className="font-semibold text-[#102A43]">{detail.format}</dd>
        </div>
        <div className="space-y-0.5">
          <dt className="text-[#627D98]">Turnaround</dt>
          <dd className="font-semibold text-[#102A43] font-mono tabular-nums">
            {detail.turnaround}
          </dd>
        </div>
      </dl>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-[#102A43]">What You Get</p>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:text-sm text-[#202B35]/85">
          {detail.components.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="text-[#627D98] select-none" aria-hidden="true">
                —
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {(onAction || onDismiss) && (
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
          {onAction && actionLabel && (
            <button
              type="button"
              onClick={onAction}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#102A43] rounded-md hover:bg-[#1C3D5A] transition-colors whitespace-nowrap"
            >
              <span>{actionLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              className="text-xs font-medium text-[#627D98] hover:text-[#102A43] transition-colors"
            >
              Close preview
            </button>
          )}
        </div>
      )}
    </div>
  );
}
