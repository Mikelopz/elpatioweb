import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, OFFICIAL_LOGO, SITE_CONFIG } from '../data/siteConfig';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111111] text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zona 1: Logotipo oficial intacto */}
        <a
          href="#inicio"
          aria-label="El Patio — Ir al inicio"
          className="flex shrink-0 items-center py-1 focus-visible:outline-offset-4"
        >
          <img
            src={OFFICIAL_LOGO.src}
            alt={OFFICIAL_LOGO.alt}
            className="h-8 w-auto object-contain mix-blend-lighten sm:h-9"
          />
        </a>

        {/* Zona 2: Enlaces de navegación principales */}
        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="nav-link-editorial shrink-0 whitespace-nowrap text-sm font-medium text-white/85 transition-colors duration-150 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Acción principal + menú móvil */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={SITE_CONFIG.whatsappDefaultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[40px] shrink-0 items-center justify-center whitespace-nowrap bg-[#E52B32] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-[#c82329]"
          >
            Consultar
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-white transition-colors duration-150 hover:border-white/35 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navegación móvil"
          className="border-t border-white/10 bg-[#111111] px-4 pb-6 pt-3 lg:hidden"
        >
          <ul className="flex flex-col divide-y divide-white/10">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[48px] items-center justify-between text-base font-medium text-white/90 transition-colors hover:text-[#E52B32]"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-xs text-white/40">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-5">
            <a
              href={SITE_CONFIG.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              className="flex min-h-[48px] w-full items-center justify-center bg-[#E52B32] px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors hover:bg-[#c82329]"
            >
              Consultar por WhatsApp
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
