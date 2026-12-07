import { NAV_ITEMS, OFFICIAL_LOGO, SITE_CONFIG } from '../data/siteConfig';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#111111] py-12 text-white sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              aria-label="El Patio — Volver al inicio"
              className="inline-block focus-visible:outline-offset-4"
            >
              <img
                src={OFFICIAL_LOGO.src}
                alt={OFFICIAL_LOGO.alt}
                className="h-9 w-auto object-contain mix-blend-lighten"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Gimnasio familiar al aire libre en {SITE_CONFIG.locationLabel}. Entrenamiento
              acompañado y Pase Libre en un entorno natural.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
              Secciones
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-white/80">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors duration-150 hover:text-[#E52B32]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">
              Contacto
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <a
                  href={SITE_CONFIG.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 hover:text-[#E52B32]"
                >
                  Consultar por WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-150 hover:text-[#E52B32]"
                >
                  Instagram ({SITE_CONFIG.instagramHandle})
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© {currentYear} El Patio. Todos los derechos reservados.</p>
          <p>{SITE_CONFIG.locationLabel}</p>
        </div>
      </div>
    </footer>
  );
}
