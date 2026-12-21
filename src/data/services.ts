export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortScope: string;
  summary: string;
  href: string;
  contactOption: string;
}

export const ACTIVE_SERVICES: ServiceItem[] = [
  {
    number: '01',
    slug: 'laboratorio',
    title: 'Laboratorio Industrial',
    shortScope: 'STPS · SEMARNAT',
    summary:
      'Catálogo de 28 estudios y pruebas normativas organizados por autoridad reguladora para localizar y cotizar en segundos.',
    href: '/laboratorio/',
    contactOption: 'Estudios de laboratorio y ambiente laboral',
  },
  {
    number: '02',
    slug: 'consultoria-stps',
    title: 'Consultoría STPS',
    shortScope: 'NOM-STPS',
    summary:
      'Diagnóstico de cumplimiento, organización de evidencias y acompañamiento técnico para auditorías e inspecciones laborales.',
    href: '/consultoria-stps/',
    contactOption: 'Seguridad e higiene industrial (STPS)',
  },
  {
    number: '03',
    slug: 'gestion-ambiental',
    title: 'Gestión Ambiental',
    shortScope: 'AMBIENTAL',
    summary:
      'Estudios, permisos, evaluaciones de impacto ambiental, control de emisiones, manejo de residuos y gestión ante autoridades.',
    href: '/gestion-ambiental/',
    contactOption: 'Medio ambiente y gestión gubernamental',
  },
  {
    number: '04',
    slug: 'capacitacion',
    title: 'Capacitación',
    shortScope: 'FORMACIÓN',
    summary:
      '36 cursos técnicos en seguridad STPS, trabajos de riesgo, maquinaria, brigadas de emergencia, logística CTPAT y liderazgo.',
    href: '/capacitacion/',
    contactOption: 'Capacitación especializada',
  },
  {
    number: '05',
    slug: 'proteccion-civil',
    title: 'Protección Civil',
    shortScope: 'PREVENCIÓN',
    summary:
      'Programas internos de protección civil, estudios de vulnerabilidad, formación de brigadas, simulacros y continuidad operativa.',
    href: '/proteccion-civil/',
    contactOption: 'Protección civil',
  },
];

export const CONTACT_SERVICE_OPTIONS: string[] = [
  ...ACTIVE_SERVICES.map((s) => s.contactOption),
  'Otro servicio',
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Diagnóstico',
    description: 'Identificamos necesidades, obligaciones aplicables y riesgos.',
  },
  {
    number: '02',
    title: 'Planeación',
    description: 'Definimos un plan técnico, alcances y prioridades.',
  },
  {
    number: '03',
    title: 'Implementación',
    description: 'Acompañamos la ejecución de acciones y estudios.',
  },
  {
    number: '04',
    title: 'Seguimiento',
    description: 'Revisamos avances, cumplimiento y evidencias.',
  },
  {
    number: '05',
    title: 'Resultados',
    description: 'Fortalecemos cumplimiento normativo y continuidad operativa.',
  },
];
