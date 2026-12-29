export type EnvironmentalTrack =
  | 'Residuos y normatividad'
  | 'Licencias y reportes'
  | 'Impacto y riesgo';

export interface EnvironmentalTab {
  id: 'ALL' | EnvironmentalTrack;
  label: string;
  subtitle: string;
}

export interface EnvironmentalService {
  id: string;
  code: string;
  title: string;
  description: string;
  deliverableHint: string;
  track: EnvironmentalTrack;
}

export const ENVIRONMENTAL_TABS: EnvironmentalTab[] = [
  { id: 'ALL', label: 'Todos', subtitle: 'Portafolio completo (10)' },
  {
    id: 'Residuos y normatividad',
    label: 'Residuos y normatividad',
    subtitle: 'NOM-161, NOM-087 RPBI, NOM-052 y planes',
  },
  {
    id: 'Licencias y reportes',
    label: 'Licencias y reportes',
    subtitle: 'COI, LAU, COA, RETC e inventario GEI',
  },
  {
    id: 'Impacto y riesgo',
    label: 'Impacto y riesgo',
    subtitle: 'MIA, ERA y Programa PPA',
  },
];

export const ENVIRONMENTAL_SERVICES: EnvironmentalService[] = [
  // Residuos y normatividad
  {
    id: 'nom-161-semarnat-2011',
    code: 'NOM-161-SEMARNAT-2011',
    title: 'Residuos de manejo especial (RME)',
    description:
      'Clasificación de residuos de manejo especial, criterios de sujeción y elaboración de planes de manejo ante autoridad estatal.',
    deliverableHint: 'Plan de manejo y soporte documental',
    track: 'Residuos y normatividad',
  },
  {
    id: 'nom-087-rpbi',
    code: 'NOM-087-SEMARNAT-SSA1-2002',
    title: 'Asesoría en manejo de RPBI',
    description:
      'Asesoría técnica para identificar, separar, envasar y almacenar RPBI conforme a clasificación y lineamientos vigentes.',
    deliverableHint: 'Guía operativa y cumplimiento en sitio',
    track: 'Residuos y normatividad',
  },
  {
    id: 'nom-052-residuos-peligrosos',
    code: 'NOM-052-SEMARNAT-2005',
    title: 'Gestión de residuos peligrosos',
    description:
      'Identificación normativa de corrientes peligrosas, bitácoras, almacén temporal y planes de manejo de residuos peligrosos.',
    deliverableHint: 'Diagnóstico y plan de manejo RP',
    track: 'Residuos y normatividad',
  },
  {
    id: 'nom-083-disposicion-final',
    code: 'NOM-083-SEMARNAT-2003',
    title: 'Sitios de disposición final',
    description:
      'Asesoría técnica en requisitos ambientales y seguimiento normativo para disposición final de residuos sólidos.',
    deliverableHint: 'Evaluación técnica normativa',
    track: 'Residuos y normatividad',
  },
  {
    id: 'planes-manejo-residuos',
    code: 'PLANES DE MANEJO',
    title: 'Integración de planes de manejo (RP y RME)',
    description:
      'Diseño, registro y actualización de planes de manejo integral para residuos peligrosos y de manejo especial en planta.',
    deliverableHint: 'Expediente de registro y control',
    track: 'Residuos y normatividad',
  },

  // Licencias y reportes
  {
    id: 'coi-lau',
    code: 'COI · LAU',
    title: 'Cédula de Operación Integral y Licencia Ambiental',
    description:
      'Gestión de Licencia Ambiental Única (LAU) o Licencia de Funcionamiento, registro como generador de RP y registro de fuente fija federal o estatal.',
    deliverableHint: 'Integración y trámite ante autoridad',
    track: 'Licencias y reportes',
  },
  {
    id: 'coa-retc-gei',
    code: 'COA · RETC · GEI',
    title: 'Cédula de Operación Anual (COA)',
    description:
      'Integración y captura en COA Web federal o estatal, reporte RETC, inventario de gases de efecto invernadero (GEI) y control de bitácoras.',
    deliverableHint: 'Reporte anual y respaldo técnico',
    track: 'Licencias y reportes',
  },

  // Impacto y riesgo
  {
    id: 'mia-impacto-ambiental',
    code: 'MIA · CUSTF',
    title: 'Manifestación de Impacto Ambiental (MIA)',
    description:
      'Elaboración de MIA particular o regional, informes preventivos, estudios técnicos justificativos (CUSTF) y seguimiento de condicionantes.',
    deliverableHint: 'Estudio e integración de expediente',
    track: 'Impacto y riesgo',
  },
  {
    id: 'era-riesgo-ambiental',
    code: 'ERA',
    title: 'Estudio de Riesgo Ambiental (ERA)',
    description:
      'Análisis de riesgo en niveles 0, 1 y 2, modelación de consecuencias, determinación de radios de afectación y zonas de salvaguarda.',
    deliverableHint: 'Modelación y memoria técnica',
    track: 'Impacto y riesgo',
  },
  {
    id: 'ppa-prevencion-accidentes',
    code: 'PPA',
    title: 'Programa de Prevención de Accidentes (PPA)',
    description:
      'Integración del programa ante SEMARNAT, protocolos de respuesta a emergencias ambientales y preparación operativa de brigadas.',
    deliverableHint: 'Documento PPA y protocolos',
    track: 'Impacto y riesgo',
  },
];
