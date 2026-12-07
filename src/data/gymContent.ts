export interface Pillar {
  number: string;
  title: string;
  description: string;
}

export interface Discipline {
  id: string;
  number: string;
  name: string;
  tag: string;
  description: string;
  theme: 'dark' | 'light' | 'muted';
  spanClass: string;
}

export const HERO_CONTENT = {
  eyebrow: 'Gimnasio familiar al aire libre · Rawson, San Juan',
  titleLine1: 'ENCONTRÁ TU',
  titleHighlight: 'FORMA DE ENTRENAR.',
  description:
    'Un espacio para moverte, superarte y encontrar tu propio camino. Distintas disciplinas, una misma comunidad.',
  primaryCta: 'Explorar entrenamientos',
  secondaryCta: 'Consultar por WhatsApp',
  scrollCue: 'Deslizá para conocer El Patio',
} as const;

export const ABOUT_CONTENT = {
  eyebrow: 'Nosotros',
  title: 'Un gimnasio familiar construido alrededor de las personas.',
  lead: 'El Patio es un gimnasio familiar donde la cercanía, el compromiso y el acompañamiento forman parte de cada jornada. Creemos en un espacio abierto para entrenar a tu ritmo y sentirte parte desde el primer día.',
  closingNote:
    'Sin estructuras rígidas ni distancias: entrenás acompañado, en contacto con la naturaleza y con atención cercana.',
} as const;

export const ABOUT_PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'Cercanía',
    description:
      'Cada persona es recibida y acompañada desde su punto de partida, en un trato directo y humano.',
  },
  {
    number: '02',
    title: 'Comunidad',
    description:
      'Un espacio compartido al aire libre donde el respeto, el compañerismo y las ganas de superarse se viven en cada sesión.',
  },
  {
    number: '03',
    title: 'Compromiso',
    description:
      'Una familia involucrada personalmente en el funcionamiento diario del gimnasio y en el seguimiento de cada alumno.',
  },
];

export const DISCIPLINES_INTRO = {
  eyebrow: 'Entrenamientos',
  title: 'UN ESPACIO. DISTINTAS FORMAS DE SUPERARTE.',
  description:
    'Cada persona tiene sus propios objetivos. Por eso, en El Patio encontrás distintas formas de entrenar, mejorar y desafiarte.',
  levelsNote:
    'Tanto si recién comenzás a entrenar como si ya tenés experiencia o practicás un deporte, encontrás un lugar adaptado a vos.',
} as const;

export const DISCIPLINES: Discipline[] = [
  {
    id: 'calistenia',
    number: '01',
    name: 'Calistenia',
    tag: 'Control corporal',
    description:
      'Dominio progresivo del propio peso corporal en barras, paralelas y suelo para ganar fuerza, técnica y estabilidad.',
    theme: 'dark',
    spanClass: 'md:col-span-6 lg:col-span-7',
  },
  {
    id: 'funcional',
    number: '02',
    name: 'Funcional',
    tag: 'Movimiento integral',
    description:
      'Entrenamiento dinámico de movimientos globales para desarrollar fuerza útil, coordinación, movilidad y energía cotidiana.',
    theme: 'muted',
    spanClass: 'md:col-span-6 lg:col-span-5',
  },
  {
    id: 'musculacion',
    number: '03',
    name: 'Musculación',
    tag: 'Fuerza y estructura',
    description:
      'Trabajo ordenado con cargas progresivas y técnica cuidada para fortalecer tu musculatura de forma segura y sostenida.',
    theme: 'light',
    spanClass: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 'preparacion-deportistas',
    number: '04',
    name: 'Preparación física para deportistas',
    tag: 'Rendimiento específico',
    description:
      'Planificación orientada a las demandas de cada deporte para mejorar potencia, velocidad, resistencia y cuidado físico.',
    theme: 'dark',
    spanClass: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 'calistenia-militar',
    number: '05',
    name: 'Calistenia militar',
    tag: 'Resistencia y temple',
    description:
      'Sesiones exigentes de alta intensidad con el peso corporal orientadas a desafiar tu resistencia física y mental.',
    theme: 'muted',
    spanClass: 'md:col-span-6 lg:col-span-4',
  },
  {
    id: 'hibrido',
    number: '06',
    name: 'Entrenamiento híbrido',
    tag: 'Fuerza + capacidad aeróbica',
    description:
      'Combinación equilibrada de bloques de fuerza y resistencia cardiovascular para construir un físico versátil y completo.',
    theme: 'muted',
    spanClass: 'md:col-span-6 lg:col-span-5',
  },
  {
    id: 'aerobico',
    number: '07',
    name: 'Aeróbico',
    tag: 'Capacidad cardiovascular',
    description:
      'Entrenamiento enfocado en sostener el ritmo, mejorar el sistema cardiorrespiratorio y ganar resistencia al aire libre.',
    theme: 'light',
    spanClass: 'md:col-span-12 lg:col-span-7',
  },
];

export const FREE_PASS_CONTENT = {
  eyebrow: 'Pase Libre',
  title: 'TU ENTRENAMIENTO. TUS OBJETIVOS. TU RITMO.',
  lead: 'Con una cuota mensual única accedés al Pase Libre para elegir cómo entrenar cada semana, sin barreras entre disciplinas.',
  guidanceTitle: 'Atención personalizada incluida para todos',
  guidanceText:
    'La atención personalizada del instructor está incluida para todos los alumnos durante su entrenamiento, independientemente de la disciplina elegida. No implica un entrenador exclusivo individual, sino orientación cercana y seguimiento real en cada sesión.',
  cta: 'Consultar por el Pase Libre',
} as const;

export interface FreePassBenefit {
  id: string;
  title?: string;
  description: string;
  icon: 'check' | 'measures' | 'nutrition';
}

export const FREE_PASS_BENEFITS: FreePassBenefit[] = [
  {
    id: 'cuota-mensual',
    description: 'Abonar una cuota mensual única.',
    icon: 'check',
  },
  {
    id: 'dias-horarios',
    description: 'Asistir cualquier día y horario dentro del funcionamiento del gimnasio.',
    icon: 'check',
  },
  {
    id: 'elegir-disciplinas',
    description: 'Elegir las disciplinas que quieras realizar según tu momento y objetivo.',
    icon: 'check',
  },
  {
    id: 'combinar-modalidades',
    description: 'Combinar diferentes modalidades dentro de una misma semana.',
    icon: 'check',
  },
  {
    id: 'atencion-personalizada',
    description: 'Recibir orientación y atención personalizada durante el entrenamiento.',
    icon: 'check',
  },
  {
    id: 'medidas-corporales',
    title: 'Control y monitoreo de medidas corporales',
    description:
      'seguimiento periódico de las medidas corporales para observar y registrar la evolución de cada alumno.',
    icon: 'measures',
  },
  {
    id: 'asistencia-nutricional',
    title: 'Asistencia nutricional',
    description:
      'acompañamiento y orientación nutricional como parte de los beneficios del Pase Libre.',
    icon: 'nutrition',
  },
];

export const COMMUNITY_CONTENT = {
  eyebrow: 'Comunidad',
  title: 'Un lugar al que dan ganas de volver.',
  description:
    'Más allá de las repeticiones y los objetivos individuales, El Patio se sostiene en el encuentro diario: personas con distintos recorridos que comparten el espacio, el esfuerzo y el clima cercano del entrenamiento al aire libre.',
  instagramHeading: 'Seguí el día a día de El Patio',
  instagramText:
    'Compartimos novedades, entrenamientos y la vida cotidiana del gimnasio en nuestra cuenta oficial de Instagram.',
  instagramCta: 'Ir a Instagram',
} as const;

export const COMMUNITY_PILLARS: Pillar[] = [
  {
    number: '01',
    title: 'Sentido de pertenencia',
    description:
      'Entrenás en un espacio abierto donde nadie queda afuera. Cada alumno encuentra su lugar sin importar su nivel inicial.',
  },
  {
    number: '02',
    title: 'Compañerismo real',
    description:
      'El esfuerzo compartido construye constancia. El respeto y el aliento entre quienes entrenan hacen la diferencia en cada jornada.',
  },
  {
    number: '03',
    title: 'Ambiente natural y cercano',
    description:
      'Aire libre, trato familiar y un entorno pensado para desconectar de la rutina mientras trabajás en tu salud y rendimiento.',
  },
];
