import { ABOUT_CONTENT, ABOUT_PILLARS } from '../data/gymContent';
import { ExpandingRedLine, Reveal } from './Reveal';

export function AboutSection() {
  return (
    <section
      id="nosotros"
      aria-labelledby="nosotros-heading"
      className="border-b border-[#111111]/12 bg-[#F3F3F3] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 pb-10 sm:gap-8 sm:pb-12 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#E52B32]" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E52B32]">
                  {ABOUT_CONTENT.eyebrow}
                </p>
              </div>

              <h2
                id="nosotros-heading"
                className="mt-4 text-[clamp(1.75rem,6vw,2.75rem)] font-extrabold leading-[1.08] tracking-tight text-[#111111] [text-wrap:balance]"
              >
                {ABOUT_CONTENT.title}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#111111]/80 sm:text-lg">
                {ABOUT_CONTENT.lead}
              </p>
            </div>
          </div>
          <ExpandingRedLine className="w-full" />
        </Reveal>

        {/* Composición editorial de los tres pilares */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-12 lg:gap-8">
          <Reveal delay={0.05} className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between bg-[#111111] p-6 text-white sm:p-8 lg:p-9">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E52B32]">
                  Identidad familiar
                </p>
                <p className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-white [text-wrap:balance]">
                  Entrenar acompañado, con cercanía real.
                </p>
              </div>

              <div className="mt-8 border-t border-white/15 pt-5 sm:mt-10">
                <p className="text-sm leading-relaxed text-white/75">
                  {ABOUT_CONTENT.closingNote}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 divide-y divide-[#111111]/12 border border-[#111111]/12 bg-white lg:col-span-8">
            {ABOUT_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.number} delay={0.08 + index * 0.05}>
                <article className="group grid grid-cols-1 gap-3 p-6 transition-colors duration-150 hover:bg-[#FAFAFA] sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:p-8">
                  <div className="flex items-center gap-3 sm:col-span-4">
                    <span className="text-lg font-extrabold tabular-nums text-[#E52B32]">
                      {pillar.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-[1px] w-6 bg-[#111111]/20 transition-all duration-200 group-hover:w-10 group-hover:bg-[#E52B32]"
                    />
                    <h3 className="text-lg font-extrabold tracking-tight text-[#111111] sm:text-xl">
                      {pillar.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[#111111]/75 sm:col-span-8 sm:text-base">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
