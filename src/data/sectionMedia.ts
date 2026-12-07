export type SectionMediaId = 'hero' | 'disciplines' | 'freePass';

export interface SectionMediaSlot {
  id: SectionMediaId;
  index: string;
  sectionLabel: string;
  slotTitle: string;
  slotDescription: string;
  filename: string;
  expectedPath: string;
  /** Ruta activa de la imagen. Mantener null hasta subir el archivo real a public/assets/images/. */
  src: string | null;
  /** Cambiar a true cuando la fotografía real esté disponible en public/assets/images/. */
  enabled: boolean;
  alt: string;
  objectPosition: 'center' | 'top';
  theme: 'light' | 'muted' | 'dark';
}

export const SECTION_MEDIA: Record<SectionMediaId, SectionMediaSlot> = {
  hero: {
    id: 'hero',
    index: '01',
    sectionLabel: 'Inicio',
    slotTitle: 'Vista principal de El Patio',
    slotDescription: 'Espacio reservado para la fotografía general del gimnasio al aire libre.',
    filename: 'inicio-patio.jpg',
    expectedPath: '/assets/images/inicio-patio.jpg',
    src: '/assets/images/inicio-patio.jpg',
    enabled: true,
    alt: 'Vista general del gimnasio al aire libre El Patio en Rawson, San Juan',
    objectPosition: 'center',
    theme: 'light',
  },
  disciplines: {
    id: 'disciplines',
    index: '03',
    sectionLabel: 'Entrenamientos',
    slotTitle: 'Entrenamiento en El Patio',
    slotDescription: 'Espacio reservado para la fotografía real de una persona entrenando en el gimnasio.',
    filename: 'entrenamientos-sesion.jpg',
    expectedPath: '/assets/images/entrenamientos-sesion.jpg',
    src: '/assets/images/entrenamientos-sesion.jpg',
    enabled: true,
    alt: 'Persona entrenando al aire libre en las instalaciones de El Patio',
    objectPosition: 'center',
    theme: 'light',
  },
  freePass: {
    id: 'freePass',
    index: '04',
    sectionLabel: 'Pase Libre',
    slotTitle: 'Acompañamiento del instructor',
    slotDescription: 'Espacio reservado para la fotografía real de un instructor acompañando a un alumno.',
    filename: 'pase-libre-acompanamiento.jpg',
    expectedPath: '/assets/images/pase-libre-acompanamiento.jpg',
    src: '/assets/images/pase-libre-acompanamiento.jpg',
    enabled: true,
    alt: 'Instructor de El Patio acompañando a un alumno durante su entrenamiento',
    objectPosition: 'top',
    theme: 'dark',
  },
};
