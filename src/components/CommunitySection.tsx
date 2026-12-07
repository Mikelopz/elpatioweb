import { ArrowUpRight, Instagram } from 'lucide-react';
import { COMMUNITY_PHOTOS } from '../data/communityPhotos';
import { COMMUNITY_CONTENT, COMMUNITY_PILLARS } from '../data/gymContent';
import { SITE_CONFIG } from '../data/siteConfig';
import { PhotoCarousel } from './PhotoCarousel';
import { ExpandingRedLine, Reveal } from './Reveal';

export function CommunitySection() {
  return (
    <section
      id="comunidad"
      aria-labelledby="comunidad-heading"
      className="border-b border-[#111111]/12 bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 pb-8 sm:gap-8 sm:pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#E52B32]" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E52B32]">
                  {COMMUNITY_CONTENT.eyebrow}
                </p>
              </div>
              <h2
                id="comunidad-heading"
                className="mt-4 text-[clamp(1.75rem,6vw,2.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#111111] [text-wrap:balance]"
              >
                {COMMUNITY_CONTENT.title}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#111111]/75 sm:text-lg">
                {COMMUNITY_CONTENT.description}
              </p>
            </div>
          </div>
          <ExpandingRedLine className="w-full" />
        </Reveal>

        {/* Composición editorial: pilares de comunidad */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 md:grid-cols-12 lg:gap-6">
          {COMMUNITY_PILLARS.map((pillar, index) => (
            <Reveal
              key={pillar.number}
              delay={0.05 + index * 0.05}
              className="md:col-span-4"
            >
              <article className="group flex h-full flex-col justify-between border border-[#111111]/12 bg-[#F3F3F3] p-6 transition-colors duration-150 hover:border-[#111111]/40 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-3xl font-extrabold tabular-nums text-[#E52B32]">
                      {pillar.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-8 bg-[#111111]/20 transition-all duration-200 group-hover:w-12 group-hover:bg-[#E52B32]"
                    />
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold tracking-tight text-[#111111]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#111111]/75 sm:text-base">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#111111]/10 pt-3.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111]/45">
                  El Patio · Rawson
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Encabezado y carrusel de fotografías reales de El Patio */}
        <Reveal delay={0.1}>
          <div className="mt-12 border-t border-[#111111]/12 pt-10 sm:mt-14 sm:pt-12">
            <div className="mb-6 flex flex-col gap-3 sm:mb-8 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-7 bg-[#E52B32]" />
                  <h3 className="text-[clamp(1.65rem,5.5vw,2.5rem)] font-extrabold uppercase leading-none tracking-tight text-[#111111]">
                    CONOCÉ <span className="text-[#E52B32]">EL PATIO.</span>
                  </h3>
                </div>
                <p className="mt-3 text-base leading-relaxed text-[#111111]/75 sm:text-lg">
                  Un espacio para entrenar, compartir y superarte.
                </p>
              </div>
            </div>

            <PhotoCarousel photos={COMMUNITY_PHOTOS} />
          </div>
        </Reveal>

        {/* Bloque gráfico hacia Instagram oficial */}
        <Reveal delay={0.14}>
          <div className="mt-6 flex flex-col items-start justify-between gap-6 bg-[#111111] p-6 text-white sm:mt-8 sm:flex-row sm:items-center sm:p-9">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <Instagram aria-hidden="true" className="h-4 w-4 text-[#E52B32]" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E52B32]">
                  {SITE_CONFIG.instagramHandle}
                </p>
              </div>
              <h3 className="mt-2.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                {COMMUNITY_CONTENT.instagramHeading}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75 sm:text-base">
                {COMMUNITY_CONTENT.instagramText}
              </p>
            </div>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-[#E52B32] px-6 py-3 text-sm font-bold uppercase tracking-[0.06em] text-white transition-colors duration-150 hover:bg-[#c82329] sm:w-auto"
            >
              <span>{COMMUNITY_CONTENT.instagramCta}</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
