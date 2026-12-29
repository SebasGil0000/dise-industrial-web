export interface NavItem {
  label: string;
  href: string;
}

export const SITE = {
  name: 'DISE Industrial',
  url: 'https://diseindustrial.com',
  description:
    'Consultoría en cumplimiento normativo STPS, capacitación especializada, estudios de laboratorio acreditado, protección civil y gestión ambiental.',
  contact: {
    // Temporary placeholders visible for client layout review; replace with official numbers/email once confirmed
    showDirectChannels: true,
    isPlaceholderContact: true,
    phoneDisplay: '123 456 7890',
    phoneE164: '+521234567890',
    whatsappDisplay: '123 456 7890',
    whatsappDigits: '521234567890',
    email: 'ejemplo@diseindustrial.com',
    formEndpoint: '/contacto.php',
  },
  coverage: {
    national:
      'Cobertura en toda la República Mexicana para todos nuestros servicios.',
    trainingInternational:
      'Capacitación especializada disponible en todo México y Colombia.',
    summary:
      'Cobertura en toda la República Mexicana (todos los servicios) · Capacitación también en Colombia.',
  },
  tracking: {
    gtmId: import.meta.env.PUBLIC_GTM_ID || 'GTM-NCRSMMZW',
    // Disabled by default until Google Ads / GTM phase is activated
    enableGtm: import.meta.env.PUBLIC_ENABLE_GTM === 'true',
  },
  nav: [
    { label: 'Consultoría STPS', href: '/consultoria-stps/' },
    { label: 'Capacitación', href: '/capacitacion/' },
    { label: 'Laboratorio Acreditado', href: '/laboratorio/' },
    { label: 'Protección Civil', href: '/proteccion-civil/' },
    { label: 'Gestión Ambiental', href: '/gestion-ambiental/' },
  ] satisfies NavItem[],
  disclaimers: {
    general:
      'La aplicación de normas y el alcance de servicios acreditados se confirman en la cotización para cada proyecto.',
    accreditation:
      'Acreditación y alcance: los estudios que requieran un laboratorio acreditado se realizarán sujetos a la acreditación y alcance vigente del laboratorio ejecutor. La inclusión de una norma en este listado no implica que DISE Industrial posea acreditación propia ni garantiza disponibilidad inmediata de cada prueba. Se verifica en la cotización.',
  },
} as const;
