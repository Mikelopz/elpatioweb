import { Apple, ArrowUpRight, Check, Ruler } from 'lucide-react';
import { motion } from 'motion/react';
import { FREE_PASS_BENEFITS, FREE_PASS_CONTENT, type FreePassBenefit } from '../data/gymContent';
import { SECTION_MEDIA } from '../data/sectionMedia';
import { SITE_CONFIG } from '../data/siteConfig';
import { ExpandingRedLine, Reveal } from './Reveal';
import { SectionPhotoSlot } from './SectionPhotoSlot';

function renderBenefitIcon(icon: FreePassBenefit['icon']) {
  if (icon === 'measures') {
    return <Ruler className="h-3.5 w-3.5" strokeWidth={2.25} />;
  }
  if (icon === 'nutrition') {
    return <Apple className="h-3.5 w-3.5" strokeWidth={2.25} />;
  }
  return <Check className="h-3.5 w-3.5" strokeWidth={2.5} />;
}

export function FreePassSection() {
  return (
    <section
      id="pase-libre"
      aria-labelledby="pase-libre-heading"
      className="border-b border-white/10 bg-[#111111] py-14 text-white sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Bloque principal tipográfico */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#E52B32]" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E52B32]">
                  {FREE_PASS_CONTENT.eyebrow}
                </p>
              </div>

              <h2
                id="pase-libre-heading"
                className="mt-4 text-[clamp(1.75rem,6.5vw,2.75rem)] font-extrabold uppercase leading-[1.03] tracking-tight text-white [text-wrap:balance]"
              >
                {FREE_PASS_CONTENT.title}
              </h2>

              <ExpandingRedLine className="mt-6 w-28" />

              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
                {FREE_PASS_CONTENT.lead}
              </p>

              {/* Bloque destacado de atención personalizada incluida */}
              <div className="mt-8 border border-white/15 bg-[#181818] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-4">
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#E52B32]">
                    {FREE_PASS_CONTENT.guidanceTitle}
                  </p>
                  <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-[#E52B32]" />
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/85 sm:text-base">
                  {FREE_PASS_CONTENT.guidanceText}
                </p>
              </div>

              <SectionPhotoSlot
                slot={SECTION_MEDIA.freePass}
                className="mt-6 aspect-[4/3] w-full sm:mt-8 sm:aspect-[16/10]"
              />
            </div>

            {/* Bloque estructurado de beneficios y acción */}
            <div className="flex flex-col justify-between border border-white/15 bg-[#161616] p-6 sm:p-9 lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-white/12 pb-5">
                  <h3 className="text-xl font-extrabold tracking-tight text-white">
                    Qué incluye tu Pase Libre
                  </h3>
                  <span className="text-xs font-bold tabular-nums uppercase tracking-[0.12em] text-white/50">
                    Cuota mensual única
                  </span>
                </div>

                <ul className="mt-6 divide-y divide-white/10">
                  {FREE_PASS_BENEFITS.map((benefit, index) => (
                    <motion.li
                      key={benefit.id}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(index * 0.04, 0.24),
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0 sm:gap-4 sm:py-4"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center bg-[#E52B32] text-white"
                      >
                        {renderBenefitIcon(benefit.icon)}
                      </span>
                      <div className="min-w-0 flex-1 text-sm leading-relaxed text-white/85 sm:text-base">
                        {benefit.title ? (
                          <>
                            <strong className="font-bold text-white">{benefit.title}: </strong>
                            <span>{benefit.description}</span>
                          </>
                        ) : (
                          <span>{benefit.description}</span>
                        )}
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/12 pt-6">
                <a
                  href={SITE_CONFIG.whatsappDefaultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 bg-[#E52B32] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-[#c82329] sm:w-auto"
                >
                  <span>{FREE_PASS_CONTENT.cta}</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
