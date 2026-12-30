import { STPS_NORMS } from './stps';
import { TRAINING_CATEGORIES } from './training';
import { LAB_STUDIES } from './laboratory';
import { CIVIL_PROTECTION_SERVICES } from './civilProtection';
import { ENVIRONMENTAL_SERVICES } from './environmental';

export interface BuyerIntent {
  id: string;
  statement: string;
  serviceLabel: string;
  scopeSummary: string;
  href: string;
  ctaLabel: string;
  badge?: string;
}

export interface ShowcaseService {
  key:
    | 'consultoria-stps'
    | 'capacitacion'
    | 'laboratorio'
    | 'proteccion-civil'
    | 'gestion-ambiental';
  number: string;
  title: string;
  countLabel: string;
  tagline: string;
  summary: string;
  highlights: string[];
  coverage: string;
  badge?: string;
  href: string;
  ctaLabel: string;
}

export interface QuickSearchItem {
  code: string;
  title: string;
  area: string;
  href: string;
  search: string;
}

const totalCourses = TRAINING_CATEGORIES.reduce(
  (acc, c) => acc + c.courses.length,
  0,
);

export const BUYER_INTENTS: BuyerIntent[] = [
  {
    id: 'stps',
    statement:
      'Necesito cumplir con normas NOM-STPS o preparar mi planta para una inspección laboral.',
    serviceLabel: 'Consultoría STPS',
    scopeSummary: `${STPS_NORMS.length} normas NOM-STPS seleccionables: diagnóstico de brechas, carpetas de evidencia y plan de acción.`,
    href: '/consultoria-stps/',
    ctaLabel: 'Ir al catálogo NOM-STPS',
  },
  {
    id: 'capacitacion',
    statement:
      'Necesito capacitar a mi equipo en seguridad industrial, maquinaria o brigadas.',
    serviceLabel: 'Capacitación',
    scopeSummary: `${totalCourses} temas técnicos in-company en 6 áreas operativas. Cobertura en México y Colombia.`,
    href: '/capacitacion/',
    ctaLabel: 'Explorar temas de capacitación',
    badge: 'México · Colombia',
  },
  {
    id: 'laboratorio',
    statement:
      'Necesito estudios o mediciones de laboratorio acreditado (ruido, iluminación, químicos, agua o emisiones).',
    serviceLabel: 'Laboratorio Acreditado',
    scopeSummary: `${LAB_STUDIES.length} estudios organizados por autoridad (STPS, SEMARNAT, CDMX/SEDEMA y SSA) listos para cotizar.`,
    href: '/laboratorio/',
    ctaLabel: 'Abrir catálogo de laboratorio',
  },
  {
    id: 'proteccion-civil',
    statement:
      'Necesito Programa Interno de Protección Civil, dictámenes técnicos o entrenamiento de brigadas.',
    serviceLabel: 'Protección Civil',
    scopeSummary: `${CIVIL_PROTECTION_SERVICES.length} servicios clave: PIPC, análisis de vulnerabilidad, dictámenes eléctrico, de gas y estructural, y simulacros.`,
    href: '/proteccion-civil/',
    ctaLabel: 'Ver servicios de Protección Civil',
  },
  {
    id: 'gestion-ambiental',
    statement:
      'Necesito trámites ambientales, manejo de residuos (NOM-161 / RPBI), COA, LAU o MIA.',
    serviceLabel: 'Gestión Ambiental',
    scopeSummary: `${ENVIRONMENTAL_SERVICES.length} trámites y estudios federales y estatales estructurados por frente regulatorio.`,
    href: '/gestion-ambiental/',
    ctaLabel: 'Ver catálogo de Gestión Ambiental',
  },
];

export const SHOWCASE_SERVICES: ShowcaseService[] = [
  {
    key: 'consultoria-stps',
    number: '01',
    title: 'Consultoría STPS',
    countLabel: `${STPS_NORMS.length} normas NOM-STPS`,
    tagline: 'Cumplimiento laboral sin improvisación',
    summary:
      'Identificamos qué normas aplican a tu operación, detectamos brechas reales y estructuramos la evidencia lista para auditoría.',
    highlights: [
      'Catálogo seleccionable por clasificación oficial (Seguridad, Salud, Organización y Específicas)',
      'Matriz de obligaciones y plan de acción calendarizado',
      'Acompañamiento técnico para inspecciones federales',
    ],
    coverage: 'Cobertura en toda la República Mexicana',
    href: '/consultoria-stps/',
    ctaLabel: 'Seleccionar normas NOM-STPS',
  },
  {
    key: 'capacitacion',
    number: '02',
    title: 'Capacitación',
    countLabel: `${totalCourses} temas técnicos`,
    tagline: 'Formación práctica para reducir riesgos en sitio',
    summary:
      'Programas empresariales enfocados en seguridad operativa, trabajos de alto riesgo, equipos, emergencias, logística CTPAT y liderazgo.',
    highlights: [
      '6 áreas especializadas adaptables al giro y turno de tu planta',
      'Alturas, LOTO, espacios confinados, montacargas, brigadas y más',
      'Programas in-company en México y Colombia',
    ],
    coverage: 'Disponible en México y Colombia',
    badge: 'MÉXICO · COLOMBIA',
    href: '/capacitacion/',
    ctaLabel: 'Explorar catálogo de cursos',
  },
  {
    key: 'laboratorio',
    number: '03',
    title: 'Laboratorio Acreditado',
    countLabel: `${LAB_STUDIES.length} estudios normativos`,
    tagline: 'Evaluaciones y muestreos con trazabilidad',
    summary:
      'Localiza en segundos los estudios de ambiente laboral, emisiones a la atmósfera, agua y residuos según la autoridad que te regula.',
    highlights: [
      'Agrupado por autoridad: STPS, SEMARNAT, CDMX/SEDEMA y SSA',
      'Incluye NOM-010, NOM-011, NOM-025, NADF-005-2013 y más',
      'Selección múltiple para cotizar todos tus estudios juntos',
    ],
    coverage: 'Cobertura en toda la República Mexicana',
    href: '/laboratorio/',
    ctaLabel: 'Seleccionar estudios de laboratorio',
  },
  {
    key: 'proteccion-civil',
    number: '04',
    title: 'Protección Civil',
    countLabel: `${CIVIL_PROTECTION_SERVICES.length} servicios técnicos`,
    tagline: 'Prevención real y continuidad operativa',
    summary:
      'Integramos programas internos, análisis de vulnerabilidad, dictámenes independientes y preparación práctica de brigadas.',
    highlights: [
      'PIPC y análisis de riesgo y vulnerabilidad del inmueble',
      'Dictámenes separados: eléctrico, de gas (LP/Natural) y estructural',
      'Planeación de simulacros y entrenamiento táctico de brigadas',
    ],
    coverage: 'Cobertura en toda la República Mexicana',
    href: '/proteccion-civil/',
    ctaLabel: 'Ver alcance de Protección Civil',
  },
  {
    key: 'gestion-ambiental',
    number: '05',
    title: 'Gestión Ambiental',
    countLabel: `${ENVIRONMENTAL_SERVICES.length} trámites y estudios`,
    tagline: 'Cumplimiento ambiental federal y estatal',
    summary:
      'Atendemos requerimientos de residuos, licencias, reportes anuales y estudios de impacto o riesgo ante SEMARNAT y estados.',
    highlights: [
      'Residuos de manejo especial (NOM-161) y asesoría RPBI (NOM-087)',
      'Licencia Ambiental (LAU/COI), COA, RETC e inventario GEI',
      'Estudios MIA, ERA y Programa de Prevención de Accidentes (PPA)',
    ],
    coverage: 'Cobertura en toda la República Mexicana',
    href: '/gestion-ambiental/',
    ctaLabel: 'Seleccionar trámites ambientales',
  },
];

export const WHY_DISE_ITEMS = [
  {
    number: '01',
    title: 'Experiencia verificable',
    status: 'Pendiente',
  },
  {
    number: '02',
    title: 'Sectores atendidos',
    status: 'Pendiente',
  },
  {
    number: '03',
    title: 'Acompañamiento concreto',
    status: 'Pendiente',
  },
];

export const WORK_METHOD = [
  {
    step: '01',
    title: 'Diagnóstico',
    detail: 'Identificamos obligaciones aplicables y prioridades reales de tu planta.',
  },
  {
    step: '02',
    title: 'Alcance claro',
    detail: 'Definimos normas, estudios o cursos con propuesta técnica y calendario.',
  },
  {
    step: '03',
    title: 'Ejecución en sitio',
    detail: 'Acompañamos mediciones, capacitaciones e integración documental.',
  },
  {
    step: '04',
    title: 'Evidencia y cierre',
    detail: 'Entregamos respaldo técnico organizado listo para auditoría o inspección.',
  },
];

export const QUICK_SEARCH_INDEX: QuickSearchItem[] = [
  ...STPS_NORMS.map((n) => ({
    code: n.code,
    title: n.name,
    area: 'Consultoría STPS',
    href: '/consultoria-stps/',
    search: `${n.code} ${n.name} ${n.description} ${n.category} stps`,
  })),
  ...LAB_STUDIES.map((s) => ({
    code: s.code,
    title: s.name,
    area: 'Laboratorio Acreditado',
    href: '/laboratorio/',
    search: `${s.code} ${s.name} ${s.description} ${s.authority} ${s.focus} laboratorio`,
  })),
  ...TRAINING_CATEGORIES.flatMap((cat) =>
    cat.courses.map((course) => ({
      code: 'CURSO',
      title: course,
      area: 'Capacitación',
      href: '/capacitacion/',
      search: `${course} ${cat.label} capacitacion curso mexico colombia`,
    })),
  ),
  ...CIVIL_PROTECTION_SERVICES.map((p) => ({
    code: p.tag,
    title: p.title,
    area: 'Protección Civil',
    href: '/proteccion-civil/',
    search: `${p.tag} ${p.title} ${p.description} ${p.group} proteccion civil`,
  })),
  ...ENVIRONMENTAL_SERVICES.map((e) => ({
    code: e.code,
    title: e.title,
    area: 'Gestión Ambiental',
    href: '/gestion-ambiental/',
    search: `${e.code} ${e.title} ${e.description} ${e.track} gestion ambiental`,
  })),
];
