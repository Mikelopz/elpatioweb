import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import type { SectionMediaSlot } from '../data/sectionMedia';

interface SectionPhotoSlotProps {
  slot: SectionMediaSlot;
  className?: string;
  priority?: boolean;
}

const OBJECT_POSITION_CLASS: Record<SectionMediaSlot['objectPosition'], string> = {
  center: 'object-center',
  top: 'object-top',
};

const THEME_STYLES: Record<
  SectionMediaSlot['theme'],
  {
    frame: string;
    innerRule: string;
    eyebrow: string;
    title: string;
    description: string;
    badge: string;
    iconBox: string;
    footer: string;
  }
> = {
  light: {
    frame: 'border border-[#111111]/15 bg-[#F3F3F3] text-[#111111]',
    innerRule: 'border-[#111111]/10',
    eyebrow: 'text-[#E52B32]',
    title: 'text-[#111111]',
    description: 'text-[#111111]/65',
    badge: 'border border-[#111111]/15 bg-white text-[#111111]/70',
    iconBox: 'border border-[#111111]/15 bg-white text-[#E52B32]',
    footer: 'border-[#111111]/10 text-[#111111]/50',
  },
  muted: {
    frame: 'border border-[#111111]/15 bg-white text-[#111111]',
    innerRule: 'border-[#111111]/10',
    eyebrow: 'text-[#E52B32]',
    title: 'text-[#111111]',
    description: 'text-[#111111]/65',
    badge: 'border border-[#111111]/15 bg-[#F3F3F3] text-[#111111]/70',
    iconBox: 'border border-[#111111]/15 bg-[#F3F3F3] text-[#E52B32]',
    footer: 'border-[#111111]/10 text-[#111111]/50',
  },
  dark: {
    frame: 'border border-white/15 bg-[#181818] text-white',
    innerRule: 'border-white/12',
    eyebrow: 'text-[#E52B32]',
    title: 'text-white',
    description: 'text-white/65',
    badge: 'border border-white/15 bg-[#111111] text-white/70',
    iconBox: 'border border-white/15 bg-[#111111] text-[#E52B32]',
    footer: 'border-white/12 text-white/45',
  },
};

export function SectionPhotoSlot({
  slot,
  className = '',
  priority = false,
}: SectionPhotoSlotProps) {
  const resolvedSrc = slot.enabled ? (slot.src ?? slot.expectedPath) : slot.src;
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
  }, [resolvedSrc]);

  const shouldRenderImage = Boolean(resolvedSrc) && !hasError;
  const styles = THEME_STYLES[slot.theme];

  return (
    <div
      className={`relative overflow-hidden ${styles.frame} ${
        !shouldRenderImage || !isLoaded ? 'min-h-[215px]' : ''
      } ${className}`}
    >
      {(!shouldRenderImage || !isLoaded) && (
        <div
          aria-label={`${slot.sectionLabel}: ${slot.slotTitle}`}
          className="relative flex h-full w-full flex-col justify-between p-4 sm:p-6"
        >
          {/* Acento superior discreto */}
          <div className={`flex items-center justify-between gap-3 border-b pb-3 ${styles.innerRule}`}>
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="h-[2px] w-5 bg-[#E52B32]" />
              <span className={`text-[11px] font-bold uppercase tracking-[0.14em] ${styles.eyebrow}`}>
                {slot.index} · {slot.sectionLabel}
              </span>
            </div>

            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center ${styles.iconBox}`}
            >
              <Camera aria-hidden="true" className="h-4 w-4" strokeWidth={2} />
            </span>
          </div>

          <div className="my-auto py-3">
            <p className={`text-sm font-extrabold tracking-tight sm:text-base ${styles.title}`}>
              {slot.slotTitle}
            </p>
            <p className={`mt-1.5 max-w-sm text-xs leading-relaxed sm:text-sm ${styles.description}`}>
              {slot.slotDescription}
            </p>
          </div>

          <div className={`flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px] ${styles.footer}`}>
            <span className="font-semibold uppercase tracking-[0.12em]">
              Espacio fotográfico
            </span>
            <code className={`px-2 py-0.5 font-mono text-[10px] ${styles.badge}`}>
              {slot.filename}
            </code>
          </div>
        </div>
      )}

      {shouldRenderImage && resolvedSrc && (
        <img
          src={resolvedSrc}
          alt={slot.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => {
            setHasError(true);
            setIsLoaded(false);
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            OBJECT_POSITION_CLASS[slot.objectPosition]
          } ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  );
}
