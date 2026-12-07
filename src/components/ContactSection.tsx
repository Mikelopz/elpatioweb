import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Reveal } from './Reveal';

export function ContactSection() {
  return (
    <section
      id="contacto"
      aria-labelledby="contacto-heading"
      className="bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 border border-[#111111]/15 bg-[#F3F3F3] p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:p-14">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="h-[2px] w-8 bg-[#E52B32]" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#E52B32]">
                  Contacto directo
                </p>
              </div>
              <h2
                id="contacto-heading"
                className="mt-4 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl [text-wrap:balance]"
              >
                Empezá hoy con asesoramiento directo.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#111111]/75">
                Escribinos por WhatsApp para consultar sobre el Pase Libre, las disciplinas
                disponibles o contarnos tu objetivo para orientarte en tu inicio.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col">
              <a
                href={SITE_CONFIG.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 bg-[#E52B32] px-6 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors duration-150 hover:bg-[#c82329]"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                <span>Consultar por WhatsApp</span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 border border-[#111111]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#111111] transition-colors duration-150 hover:border-[#111111]"
              >
                <Instagram aria-hidden="true" className="h-4 w-4 text-[#E52B32]" />
                <span>Visitar Instagram ({SITE_CONFIG.instagramHandle})</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
