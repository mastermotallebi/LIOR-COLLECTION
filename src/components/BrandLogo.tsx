import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden bg-[#f3efe8] border border-black/10 shrink-0 ${
            compact ? 'w-8 h-8' : 'w-10 h-10'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.latinName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-xl shrink-0 font-serif font-bold ${
            compact ? 'w-8 h-8 text-sm' : 'w-10 h-10 text-base'
          } ${
            isLightText
              ? 'bg-[#f3efe8] text-[#141416]'
              : 'bg-[#141416] text-[#f3efe8]'
          }`}
          aria-hidden="true"
        >
          LR.
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.16em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-stone-300' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
