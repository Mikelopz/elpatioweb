import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function LocationSection() {
  return (
    <section
      id="ubicacion"
      aria-labelledby="ubicacion-heading"
      className="border-b border-[#111111]/12 bg-[#F3F3F3] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#E52B32]" />
            <h2
              id="ubicacion-heading"
              className="text-xs font-bold uppercase tracking-[0.14em] text-[#111111]"
            >
              Ubicación
            </h2>
          </div>

          <div className="overflow-hidden border border-[#111111]/15 bg-white">
            <iframe
              src={SITE_CONFIG.googleMapsEmbedUrl}
              title="Ubicación de El Patio - Gimnasio al Aire Libre"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-[380px] w-full border-0 sm:h-[460px] lg:h-[520px]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
