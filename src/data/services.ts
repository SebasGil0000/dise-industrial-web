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
    slug: 'consultoria-stps',
    title: 'Consultoría STPS',
    shortScope: 'NOM-STPS',
    summary:
      'Diagnóstico de cumplimiento, selección por norma NOM-STPS, organización de evidencias y acompañamiento para auditorías e inspecciones laborales.',
    href: '/consultoria-stps/',
    contactOption: 'Seguridad e higiene industrial (STPS)',
  },
  {
    number: '02',
    slug: 'capacitacion',
    title: 'Capacitación',
    shortScope: 'MÉXICO · COLOMBIA',
    summary:
      'Cursos técnicos en seguridad STPS, trabajos de riesgo, maquinaria, brigadas de emergencia, logística CTPAT y liderazgo. Disponible en México y Colombia.',
    href: '/capacitacion/',
    contactOption: 'Capacitación especializada',
  },
  {
    number: '03',
    slug: 'laboratorio',
    title: 'Laboratorio Acreditado',
    shortScope: 'STPS · SEMARNAT',
    summary:
      'Catálogo de 25 estudios y pruebas normativas organizados por autoridad reguladora para localizar y cotizar en segundos.',
    href: '/laboratorio/',
    contactOption: 'Estudios de laboratorio acreditado',
  },
  {
    number: '04',
    slug: 'proteccion-civil',
    title: 'Protección Civil',
    shortScope: 'PREVENCIÓN',
    summary:
      'Programas internos de protección civil, análisis de vulnerabilidad, dictámenes eléctrico, de gas y estructural, simulacros y brigadas.',
    href: '/proteccion-civil/',
    contactOption: 'Protección civil',
  },
  {
    number: '05',
    slug: 'gestion-ambiental',
    title: 'Gestión Ambiental',
    shortScope: 'AMBIENTAL',
    summary:
      'Trámites y estudios ambientales: residuos peligrosos, manejo especial (NOM-161), asesoría RPBI (NOM-087), COI, COA, ERA, PPA y MIA.',
    href: '/gestion-ambiental/',
    contactOption: 'Medio ambiente y gestión gubernamental',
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
