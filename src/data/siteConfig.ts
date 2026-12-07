export interface NavItem {
  label: string;
  href: string;
}

const WHATSAPP_BASE_URL = 'https://wa.me/542644581759';

const DEFAULT_WHATSAPP_MESSAGE =
  '¡Hola! Estuve viendo la página de El Patio y quisiera recibir información sobre el pase libre y las disciplinas disponibles';

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage?.trim() || DEFAULT_WHATSAPP_MESSAGE;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

/**
 * Logotipo oficial original de El Patio (único recurso gráfico de marca en el proyecto).
 */
export const OFFICIAL_LOGO = {
  src: '/assets/aistudio/WhatsApp_Image_2026-11-18_at_2.45.27_AM_6eaa726d.jpeg',
  alt: 'Logotipo oficial de El Patio Gimnasio',
} as const;

export const SITE_CONFIG = {
  brandName: 'El Patio',
  locationLabel: 'Rawson, San Juan, Argentina',
  instagramUrl: 'https://www.instagram.com/elpatiogim/',
  instagramHandle: '@elpatiogim',
  whatsappDefaultUrl: buildWhatsAppUrl(),

  /**
   * Enlace oficial proporcionado para la ubicación de El Patio.
   */
  googleMapsShareUrl: 'https://maps.app.goo.gl/8j3JxqNBDijXkBJz8',

  /**
   * URL oficial de inserción (iframe) obtenida a partir del enlace
   * oficial de Google Maps de "El Patio - Gimnasio al Aire Libre".
   */
  googleMapsEmbedUrl:
    'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s-31.5730028,-68.5731043!6i17!3m1!1ses!5m1!1ses',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Entrenamientos', href: '#entrenamientos' },
  { label: 'Comunidad', href: '#comunidad' },
  { label: 'Ubicación', href: '#ubicacion' },
  { label: 'Contacto', href: '#contacto' },
];
