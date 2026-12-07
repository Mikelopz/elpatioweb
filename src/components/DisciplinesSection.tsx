import { ArrowRight } from 'lucide-react';
import { DISCIPLINES, DISCIPLINES_INTRO, type Discipline } from '../data/gymContent';
import { SECTION_MEDIA } from '../data/sectionMedia';
import { ExpandingRedLine, Reveal } from './Reveal';
import { SectionPhotoSlot } from './SectionPhotoSlot';

const THEME_STYLES: Record<
  Discipline['theme'],
  {
    container: string;
    number: string;
    tag: string;
    title: string;
    description: string;
    rule: string;
    divider: string;
  }
> = {
  dark: {
    container:
      'bg-[#111111] text-white border border-[#111111] hover:border-[#E52B32]/85 active:border-[#E52B32]',
    number: 'text-white/25 group-hover:text-[#E52B32]',
    tag: 'text-[#E52B32]',
    title: 'text-white',
    description: 'text-white/75',
    rule: 'bg-[#E52B32]',
    divider: 'border-white/12',
  },
  light: {
    container:
      'bg-white text-[#111111] border border-[#111111]/15 hover:border-[#111111] active:border-[#E52B32]',
    number: 'text-[#111111]/15 group-hover:text-[#E52B32]',
    tag: 'text-[#E52B32]',
    title: 'text-[#111111]',
    description: 'text-[#111111]/75',
    rule: 'bg-[#E52B32]',
    divider: 'border-[#111111]/10',
  },
  muted: {
    container:
      'bg-[#F3F3F3] text-[#111111] border border-[#111111]/12 hover:border-[#111111] active:border-[#E52B32]',
    number: 'text-[#111111]/20 group-hover:text-[#E52B32]',
    tag: 'text-[#111111]/65',
    title: 'text-[#111111]',
    description: 'text-[#111111]/75',
    rule: 'bg-[#111111] group-hover:bg-[#E52B32]',
    divider: 'border-[#111111]/12',
  },
};

export function DisciplinesSection() {
  return (
    <section
      id="entrenamientos"
      aria-labelledby="entrenamientos-heading"
      className="border-b border-[#111111]/12 bg-white py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 pb-8 sm:gap-8 sm:pb-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-7 bg-[#E52B32]" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E52B32]">
                  {DISCIPLINES_INTRO.eyebrow}
                </p>
              </div>
              <h2
                id="entrenamientos-heading"
                className="mt-4 text-[clamp(1.75rem,6.5vw,2.75rem)] font-extrabold uppercase leading-[1.03] tracking-tight text-[#111111] [text-wrap:balance]"
              >
                {DISCIPLINES_INTRO.title}
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-base leading-relaxed text-[#111111]/80 sm:text-lg">
                {DISCIPLINES_INTRO.description}
              </p>
              <p className="mt-3 text-sm font-medium text-[#111111]/60">
                {DISCIPLINES_INTRO.levelsNote}
              </p>
            </div>
          </div>
          <ExpandingRedLine className="w-full" />
        </Reveal>

        {/* Composición editorial asimétrica para las 7 disciplinas */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-5 md:grid-cols-12 lg:gap-6">
          {DISCIPLINES.map((discipline, index) => {
            const styles = THEME_STYLES[discipline.theme];

            return (
              <Reveal
                key={discipline.id}
                delay={Math.min(index * 0.04, 0.24)}
                className={discipline.spanClass}
              >
                <article
                  className={`group flex h-full flex-col justify-between p-6 transition-all duration-200 active:scale-[0.995] sm:p-8 ${styles.container}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className={`text-4xl font-extrabold leading-none tabular-nums tracking-tight transition-colors duration-200 sm:text-5xl ${styles.number}`}
                      >
                        {discipline.number}
                      </span>

                      <span
                        className={`text-right text-[11px] font-bold uppercase tracking-[0.12em] sm:text-xs ${styles.tag}`}
                      >
                        {discipline.tag}
                      </span>
                    </div>

                    <div className="mt-5 h-[2px] w-full overflow-hidden bg-current/10 sm:mt-6">
                      <div
                        aria-hidden="true"
                        className={`h-full w-full origin-left scale-x-[0.2] transition-transform duration-300 ease-out group-hover:scale-x-100 ${styles.rule}`}
                      />
                    </div>

                    <h3
                      className={`mt-5 text-xl font-extrabold tracking-tight sm:mt-6 sm:text-[1.65rem] ${styles.title}`}
                    >
                      {discipline.name}
                    </h3>

                    <p className={`mt-2.5 text-sm leading-relaxed sm:mt-3 sm:text-base ${styles.description}`}>
                      {discipline.description}
                    </p>
                  </div>

                  <div
                    className={`mt-7 flex items-center justify-between border-t pt-4 text-[11px] font-semibold uppercase tracking-[0.14em] sm:mt-8 ${styles.divider}`}
                  >
                    <span className="opacity-55">Disciplina {discipline.number}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block h-1.5 w-1.5 bg-[#E52B32] transition-transform duration-200 group-hover:scale-125"
                    />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Bloque puente hacia Pase Libre con espacio fotográfico de entrenamiento */}
        <Reveal delay={0.12}>
          <div className="mt-8 grid grid-cols-1 items-center gap-6 border border-[#111111]/15 bg-[#F3F3F3] p-6 sm:mt-10 sm:p-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <SectionPhotoSlot
                slot={SECTION_MEDIA.disciplines}
                className="aspect-[4/3] w-full sm:aspect-[16/10]"
              />
            </div>

            <div className="flex flex-col items-start justify-between gap-5 lg:col-span-7">
              <div className="max-w-2xl">
                <p className="text-base font-extrabold tracking-tight text-[#111111] sm:text-lg">
                  Desde tus primeros pasos hasta la preparación deportiva específica.
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#111111]/75 sm:text-base">
                  No hace falta elegir una sola disciplina ni abonar cada modalidad por separado.
                </p>
              </div>
              <a
                href="#pase-libre"
                className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#111111] px-5 py-3 text-sm font-bold uppercase tracking-[0.06em] text-white transition-colors duration-150 hover:bg-[#E52B32] sm:w-auto"
              >
                <span>Conocer el Pase Libre</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
