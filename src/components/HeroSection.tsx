import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_CONTENT } from '../data/gymContent';
import { SECTION_MEDIA } from '../data/sectionMedia';
import { SITE_CONFIG } from '../data/siteConfig';
import { SectionPhotoSlot } from './SectionPhotoSlot';

export function HeroSection() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-4rem)] flex-col justify-between border-b border-[#111111]/12 bg-white"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        {/* Identificador superior */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#111111]/12 pb-4 sm:pb-5"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111]/65 sm:text-xs">
            {HERO_CONTENT.eyebrow}
          </p>
          <span
            aria-hidden="true"
            className="hidden text-xs font-bold tabular-nums tracking-[0.14em] text-[#111111]/45 sm:inline"
          >
            01 / PORTADA
          </span>
        </motion.div>

        {/* Bloque tipográfico protagonista */}
        <div className="my-auto py-6 sm:py-10 lg:py-12">
          <h1
            id="hero-heading"
            className="max-w-5xl text-[clamp(2.125rem,8.4vw,5.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-[#111111]"
          >
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              {HERO_CONTENT.titleLine1}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.13, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 block text-[#E52B32]"
            >
              {HERO_CONTENT.titleHighlight}
            </motion.span>
          </h1>

          {/* Línea gráfica roja que se expande */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 h-[3px] w-full max-w-4xl origin-left bg-[#E52B32] sm:mt-8"
          />

          {/* Composición inferior: introducción, botones, síntesis y espacio fotográfico principal */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 grid grid-cols-1 gap-8 sm:mt-8 lg:grid-cols-12 lg:items-end lg:gap-10"
          >
            <div className="lg:col-span-6">
              <p className="max-w-xl text-base leading-relaxed text-[#111111]/80 sm:text-xl sm:leading-relaxed">
                {HERO_CONTENT.description}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href="#entrenamientos"
                  className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap bg-[#111111] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-white transition-all duration-150 hover:bg-[#E52B32] active:translate-y-px"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
                </a>

                <a
                  href={SITE_CONFIG.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 whitespace-nowrap border border-[#111111]/25 bg-white px-6 py-3.5 text-sm font-bold text-[#111111] transition-colors duration-150 hover:border-[#111111] hover:bg-[#F3F3F3] active:translate-y-px"
                >
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#E52B32]" />
                </a>
              </div>

              {/* Bloques geométricos sintéticos */}
              <div className="mt-7 grid grid-cols-3 gap-3 border-t border-[#111111]/12 pt-5 sm:mt-8">
                <div className="border-t-2 border-[#E52B32] pt-2.5">
                  <p className="text-xs font-extrabold tabular-nums text-[#E52B32]">01</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] sm:text-sm">
                    Aire libre
                  </p>
                </div>
                <div className="border-t-2 border-[#111111] pt-2.5">
                  <p className="text-xs font-extrabold tabular-nums text-[#111111]">02</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] sm:text-sm">
                    7 disciplinas
                  </p>
                </div>
                <div className="border-t-2 border-[#111111]/25 pt-2.5">
                  <p className="text-xs font-extrabold tabular-nums text-[#111111]/70">03</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.06em] text-[#111111] sm:text-sm">
                    Comunidad
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <SectionPhotoSlot
                slot={SECTION_MEDIA.hero}
                priority
                className="aspect-[4/3] w-full sm:aspect-[16/10]"
              />
            </div>
          </motion.div>
        </div>

        {/* Indicador visual de desplazamiento */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between border-t border-[#111111]/10 pt-4"
        >
          <a
            href="#nosotros"
            className="group inline-flex min-h-[44px] items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[#111111]/65 transition-colors duration-150 hover:text-[#111111] sm:text-xs"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-[#111111]/20 transition-colors duration-150 group-hover:border-[#E52B32] group-hover:text-[#E52B32]">
              <ArrowDown
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-y-0.5"
              />
            </span>
            <span>{HERO_CONTENT.scrollCue}</span>
          </a>

          <span aria-hidden="true" className="h-1.5 w-1.5 bg-[#E52B32]" />
        </motion.div>
      </div>
    </section>
  );
}
