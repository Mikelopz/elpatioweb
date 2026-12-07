import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="fixed bottom-4 right-4 z-30 flex items-center gap-2 sm:bottom-6 sm:right-6">
      {showBackToTop && (
        <button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Volver al inicio"
          title="Volver al inicio"
          className="inline-flex h-11 w-11 items-center justify-center border border-[#111111]/20 bg-white text-[#111111] shadow-sm transition-colors duration-150 hover:border-[#111111] hover:bg-[#F3F3F3]"
        >
          <ArrowUp aria-hidden="true" className="h-4 w-4" />
        </button>
      )}

      <a
        href={SITE_CONFIG.whatsappDefaultUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp"
        className="inline-flex h-11 items-center gap-2 bg-[#E52B32] px-4 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-sm transition-colors duration-150 hover:bg-[#c82329]"
      >
        <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    </div>
  );
}
