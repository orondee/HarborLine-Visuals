import { BRAND_LOGO_IMAGE } from '../data/assets';

interface BrandLogoProps {
  /**
   * "mark" crops tightly around the lighthouse & viewfinder emblem for compact
   * headers next to live wordmark text. "full" keeps the entire stacked lockup.
   */
  variant?: 'mark' | 'full';
  alt?: string;
  className?: string;
}

export function BrandLogo({
  variant = 'full',
  alt = 'HarborLine Visuals logo',
  className = '',
}: BrandLogoProps) {
  if (variant === 'mark') {
    return (
      <span
        className={`relative block overflow-hidden shrink-0 ${className}`}
        aria-hidden={alt === '' ? true : undefined}
      >
        <img
          src={BRAND_LOGO_IMAGE}
          alt={alt}
          draggable={false}
          className="absolute max-w-none w-[285.7%] h-auto -left-[92.6%] -top-[65.4%] select-none pointer-events-none"
        />
      </span>
    );
  }

  return (
    <span
      className={`relative block overflow-hidden shrink-0 ${className}`}
      aria-hidden={alt === '' ? true : undefined}
    >
      <img
        src={BRAND_LOGO_IMAGE}
        alt={alt}
        draggable={false}
        className="absolute max-w-none w-[172.4%] h-auto -left-[36.2%] -top-[36.2%] select-none pointer-events-none"
      />
    </span>
  );
}
