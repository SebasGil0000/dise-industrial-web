export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  name: 'DISE Industrial',
  url: 'https://diseindustrial.com',
  description:
    'Consultoría en cumplimiento normativo STPS, estudios de laboratorio industrial, gestión ambiental, capacitación especializada y protección civil.',
  contact: {
    // Hidden across the UI until final official phone, email, and WhatsApp are confirmed
    showDirectChannels: false,
    phoneDisplay: '',
    phoneE164: '',
    whatsappDigits: '',
    email: '',
    formEndpoint: '/contacto.php',
  },
  tracking: {
    gtmId: import.meta.env.PUBLIC_GTM_ID || 'GTM-NCRSMMZW',
    // Disabled by default until Google Ads / GTM phase is activated
    enableGtm: import.meta.env.PUBLIC_ENABLE_GTM === 'true',
  },
  nav: [
    { label: 'Laboratorio', href: '/laboratorio/' },
    { label: 'Consultoría STPS', href: '/consultoria-stps/' },
    { label: 'Gestión Ambiental', href: '/gestion-ambiental/' },
    { label: 'Capacitación', href: '/capacitacion/' },
    { label: 'Protección Civil', href: '/proteccion-civil/' },
  ] satisfies NavItem[],
  disclaimers: {
    general:
      'La aplicación de normas y el alcance de servicios acreditados se confirman en la cotización para cada proyecto.',
    accreditation:
      'Acreditación y alcance: los estudios que requieran un laboratorio acreditado se realizarán sujetos a la acreditación y alcance vigente del laboratorio ejecutor. La inclusión de una norma en este listado no implica que DISE Industrial posea acreditación propia ni garantiza disponibilidad inmediata de cada prueba. Se verifica en la cotización.',
  },
} as const;
