import { useCallback, useMemo, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import { Camera, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { CommunityPhoto } from '../data/communityPhotos';

interface PhotoCarouselProps {
  photos: CommunityPhoto[];
}

type CarouselSlot =
  | { kind: 'photo'; id: string; src: string; alt: string }
  | { kind: 'pending'; id: string };

export function PhotoCarousel({ photos }: PhotoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const validPhotos = useMemo(
    () => photos.filter((photo) => Boolean(photo.src) && !failedIds[photo.id]),
    [photos, failedIds],
  );

  /**
   * Construye al menos 3 espacios distintos para el carrusel sin duplicar
   * artificialmente una misma fotografía real ni usar imágenes de stock.
   */
  const slides: CarouselSlot[] = useMemo(() => {
    const items: CarouselSlot[] = validPhotos.map((photo) => ({
      kind: 'photo',
      id: photo.id,
      src: photo.src,
      alt: photo.alt,
    }));

    let pendingCounter = items.length + 1;
    while (items.length < 3) {
      items.push({
        kind: 'pending',
        id: `pending-slot-${pendingCounter}`,
      });
      pendingCounter += 1;
    }

    return items;
  }, [validPhotos]);

  const total = slides.length;
  const safeIndex = activeIndex % total;

  const goToIndex = useCallback(
    (nextIndex: number, dir: 1 | -1) => {
      const normalized = ((nextIndex % total) + total) % total;
      setDirection(dir);
      setActiveIndex(normalized);
    },
    [total],
  );

  const handlePrev = useCallback(() => {
    goToIndex(safeIndex - 1, -1);
  }, [goToIndex, safeIndex]);

  const handleNext = useCallback(() => {
    goToIndex(safeIndex + 1, 1);
  }, [goToIndex, safeIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches.length !== 1) return;
    touchStartRef.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (!touchStartRef.current || event.changedTouches.length !== 1) {
      touchStartRef.current = null;
      return;
    }

    const deltaX = event.changedTouches[0].clientX - touchStartRef.current.x;
    const deltaY = event.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY) * 1.15) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleImageError = (id: string) => {
    setFailedIds((prev) => ({ ...prev, [id]: true }));
  };

  const prevIndex = (safeIndex - 1 + total) % total;
  const nextIndex = (safeIndex + 1) % total;

  const prevSlot = slides[prevIndex];
  const activeSlot = slides[safeIndex];
  const nextSlot = slides[nextIndex];

  const slideTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.36, ease: [0.16, 1, 0.3, 1] as const };

  const renderSlotVisual = (slot: CarouselSlot, isCenter: boolean) => {
    if (slot.kind === 'photo') {
      return (
        <img
          src={slot.src}
          alt={slot.alt}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => handleImageError(slot.id)}
          className={
            isCenter
              ? 'block h-[76svh] max-h-[80svh] w-full rounded-2xl border border-[#111111]/12 bg-white object-cover object-center shadow-md sm:h-auto sm:max-h-[440px] sm:w-auto sm:max-w-full sm:object-contain lg:max-h-[540px]'
              : 'block h-[56svh] max-h-[60svh] w-full rounded-xl border border-[#111111]/10 bg-white object-cover object-center sm:h-auto sm:max-h-[310px] sm:w-auto sm:max-w-full sm:object-contain lg:max-h-[380px]'
          }
        />
      );
    }

    return (
      <div
        aria-label="Espacio disponible para fotografía real de El Patio"
        className={
          isCenter
            ? 'flex h-[76svh] max-h-[80svh] w-full items-center justify-center rounded-2xl border border-[#111111]/15 bg-[#EAEAEA] shadow-md sm:aspect-[3/4] sm:h-[390px] sm:max-w-[300px] lg:h-[460px] lg:max-w-[350px]'
            : 'flex h-[56svh] max-h-[60svh] w-full items-center justify-center rounded-xl border border-[#111111]/12 bg-[#EAEAEA] sm:aspect-[3/4] sm:h-[270px] sm:max-w-[210px] lg:h-[330px] lg:max-w-[250px]'
        }
      >
        <Camera
          aria-hidden="true"
          className={isCenter ? 'h-7 w-7 text-[#111111]/25' : 'h-5 w-5 text-[#111111]/20'}
          strokeWidth={1.6}
        />
      </div>
    );
  };

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Galería fotográfica de El Patio"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative -mx-4 bg-[#F3F3F3] px-0 py-4 focus-visible:outline-2 focus-visible:outline-[#E52B32] sm:mx-0 sm:px-6 sm:py-10 lg:px-10 lg:py-12"
    >
      {/* Escenario con tres fotografías visibles simultáneamente */}
      <div className="relative flex w-full items-center justify-center">
        {/* Flecha izquierda visible en móvil y escritorio */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Fotografía anterior"
          className="absolute left-1.5 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#111111]/20 bg-white/95 text-[#111111] shadow-md transition-colors duration-150 hover:border-[#E52B32] hover:bg-[#E52B32] hover:text-white active:scale-95 sm:left-1 sm:h-11 sm:w-11 lg:left-2"
        >
          <ChevronLeft aria-hidden="true" className="h-5 w-5" />
        </button>

        {/* Pista de 3 elementos visibles (izquierda, centro protagonista, derecha) */}
        <div className="flex w-full items-center justify-center gap-1.5 overflow-hidden px-0 touch-pan-y sm:gap-5 sm:px-12 lg:gap-8 lg:px-14">
          {/* Fotografía lateral izquierda */}
          <motion.button
            key={`prev-${prevSlot.id}-${safeIndex}`}
            type="button"
            onClick={handlePrev}
            aria-label="Seleccionar fotografía anterior"
            initial={
              prefersReducedMotion ? false : { opacity: 0.4, x: direction * 20, scale: 0.92 }
            }
            animate={{ opacity: 0.72, x: 0, scale: 1 }}
            whileHover={prefersReducedMotion ? undefined : { opacity: 0.95 }}
            transition={slideTransition}
            className="flex w-[11%] shrink-0 cursor-pointer items-center justify-end focus-visible:outline-offset-4 sm:w-[24%] lg:w-[24%]"
          >
            {renderSlotVisual(prevSlot, false)}
          </motion.button>

          {/* Fotografía central protagonista */}
          <motion.div
            key={`active-${activeSlot.id}-${safeIndex}`}
            initial={
              prefersReducedMotion ? false : { opacity: 0.55, x: direction * 28, scale: 0.95 }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={slideTransition}
            className="z-20 flex w-[76%] shrink-0 items-center justify-center sm:w-[44%] lg:w-[42%]"
          >
            {renderSlotVisual(activeSlot, true)}
          </motion.div>

          {/* Fotografía lateral derecha */}
          <motion.button
            key={`next-${nextSlot.id}-${safeIndex}`}
            type="button"
            onClick={handleNext}
            aria-label="Seleccionar fotografía siguiente"
            initial={
              prefersReducedMotion ? false : { opacity: 0.4, x: direction * 20, scale: 0.92 }
            }
            animate={{ opacity: 0.72, x: 0, scale: 1 }}
            whileHover={prefersReducedMotion ? undefined : { opacity: 0.95 }}
            transition={slideTransition}
            className="flex w-[11%] shrink-0 cursor-pointer items-center justify-start focus-visible:outline-offset-4 sm:w-[24%] lg:w-[24%]"
          >
            {renderSlotVisual(nextSlot, false)}
          </motion.button>
        </div>

        {/* Flecha derecha visible en móvil y escritorio */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Fotografía siguiente"
          className="absolute right-1.5 top-1/2 z-30 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#111111]/20 bg-white/95 text-[#111111] shadow-md transition-colors duration-150 hover:border-[#E52B32] hover:bg-[#E52B32] hover:text-white active:scale-95 sm:right-1 sm:h-11 sm:w-11 lg:right-2"
        >
          <ChevronRight aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      {/* Indicadores de posición debajo del carrusel */}
      <div
        role="tablist"
        aria-label="Indicadores de posición"
        className="mt-3 flex flex-wrap items-center justify-center gap-1.5 px-4 sm:mt-7 sm:px-0"
      >
        {slides.map((slot, index) => {
          const isActive = index === safeIndex;
          return (
            <button
              key={slot.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Ir a la posición ${index + 1}`}
              onClick={() => goToIndex(index, index >= safeIndex ? 1 : -1)}
              className="inline-flex min-h-[36px] items-center justify-center px-1 py-2 focus-visible:outline-offset-2"
            >
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? 'w-8 bg-[#E52B32]'
                    : 'w-4 bg-[#111111]/20 hover:bg-[#111111]/45'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
