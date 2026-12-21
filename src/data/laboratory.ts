export type RegulatoryAuthority =
  | 'STPS'
  | 'SEMARNAT'
  | 'CDMX / SEDEMA'
  | 'SSA / Salud';

export type StudyFocus =
  | 'Ambiente laboral'
  | 'Atmósfera'
  | 'Agua'
  | 'Residuos';

export interface AuthorityTab {
  id: 'ALL' | RegulatoryAuthority;
  label: string;
  subtitle: string;
}

export interface LabStudy {
  id: string;
  authority: RegulatoryAuthority;
  code: string;
  name: string;
  description: string;
  focus: StudyFocus;
}

export const AUTHORITY_TABS: AuthorityTab[] = [
  {
    id: 'ALL',
    label: 'Todos',
    subtitle: 'Catálogo completo (28)',
  },
  {
    id: 'STPS',
    label: 'STPS',
    subtitle: 'Ambiente laboral y seguridad',
  },
  {
    id: 'SEMARNAT',
    label: 'SEMARNAT',
    subtitle: 'Medio ambiente federal',
  },
  {
    id: 'CDMX / SEDEMA',
    label: 'CDMX / SEDEMA',
    subtitle: 'Normativa local',
  },
  {
    id: 'SSA / Salud',
    label: 'SSA / Salud',
    subtitle: 'Calidad sanitaria',
  },
];

export const LAB_STUDIES: LabStudy[] = [
  // STPS — Ambiente laboral y seguridad (7)
  {
    id: 'nom-011-stps-2001',
    authority: 'STPS',
    code: 'NOM-011-STPS-2001',
    name: 'Ruido',
    description: 'Evaluación de exposición laboral al ruido.',
    focus: 'Ambiente laboral',
  },
  {
    id: 'nom-012-stps-2012',
    authority: 'STPS',
    code: 'NOM-012-STPS-2012',
    name: 'Radiaciones ionizantes',
    description: 'Evaluación de condiciones relacionadas con radiaciones ionizantes.',
    focus: 'Ambiente laboral',
  },
  {
    id: 'nom-013-stps-1993',
    authority: 'STPS',
    code: 'NOM-013-STPS-1993',
    name: 'Radiaciones no ionizantes',
    description: 'Evaluación de exposición a radiaciones no ionizantes.',
    focus: 'Ambiente laboral',
  },
  {
    id: 'nom-014-stps-2000',
    authority: 'STPS',
    code: 'NOM-014-STPS-2000',
    name: 'Presiones ambientales anormales',
    description: 'Evaluación de condiciones de presión ambiental anormal.',
    focus: 'Ambiente laboral',
  },
  {
    id: 'nom-015-stps-2001',
    authority: 'STPS',
    code: 'NOM-015-STPS-2001',
    name: 'Condiciones térmicas',
    description: 'Evaluación de condiciones térmicas elevadas o abatidas.',
    focus: 'Ambiente laboral',
  },
  {
    id: 'nom-024-stps-2001',
    authority: 'STPS',
    code: 'NOM-024-STPS-2001',
    name: 'Vibraciones',
    description: 'Evaluación de exposición a vibraciones.',
    focus: 'Ambiente laboral',
  },
  {
    id: 'nom-025-stps-2008',
    authority: 'STPS',
    code: 'NOM-025-STPS-2008',
    name: 'Iluminación',
    description: 'Evaluación de niveles de iluminación en el centro de trabajo.',
    focus: 'Ambiente laboral',
  },

  // SEMARNAT — Medio ambiente federal (16: Atmósfera, Agua y Residuos)
  {
    id: 'nom-043-semarnat-1993',
    authority: 'SEMARNAT',
    code: 'NOM-043-SEMARNAT-1993',
    name: 'Partículas sólidas en fuentes fijas',
    description: 'Emisión de partículas sólidas provenientes de fuentes fijas.',
    focus: 'Atmósfera',
  },
  {
    id: 'nom-035-semarnat-1993',
    authority: 'SEMARNAT',
    code: 'NOM-035-SEMARNAT-1993',
    name: 'Partículas suspendidas en aire',
    description: 'Determinación de concentración de partículas suspendidas.',
    focus: 'Atmósfera',
  },
  {
    id: 'nom-081-semarnat-1994',
    authority: 'SEMARNAT',
    code: 'NOM-081-SEMARNAT-1994',
    name: 'Ruido de fuentes fijas',
    description: 'Emisión de ruido de fuentes fijas.',
    focus: 'Atmósfera',
  },
  {
    id: 'nom-085-semarnat-2011',
    authority: 'SEMARNAT',
    code: 'NOM-085-SEMARNAT-2011',
    name: 'Emisiones de contaminantes',
    description: 'Límites de emisión de contaminantes a la atmósfera.',
    focus: 'Atmósfera',
  },
  {
    id: 'metodo-epa-18',
    authority: 'SEMARNAT',
    code: 'Método EPA-18',
    name: 'Compuestos orgánicos volátiles',
    description: 'Análisis de compuestos orgánicos volátiles.',
    focus: 'Atmósfera',
  },
  {
    id: 'nom-001-semarnat-2021',
    authority: 'SEMARNAT',
    code: 'NOM-001-SEMARNAT-2021',
    name: 'Descargas a aguas nacionales',
    description: 'Contaminantes en descargas a aguas y bienes nacionales.',
    focus: 'Agua',
  },
  {
    id: 'nom-002-semarnat-1996',
    authority: 'SEMARNAT',
    code: 'NOM-002-SEMARNAT-1996',
    name: 'Descargas a alcantarillado',
    description: 'Contaminantes en descargas al alcantarillado urbano o municipal.',
    focus: 'Agua',
  },
  {
    id: 'nom-003-semarnat-1997',
    authority: 'SEMARNAT',
    code: 'NOM-003-SEMARNAT-1997',
    name: 'Reúso de aguas tratadas',
    description: 'Aguas residuales tratadas reutilizadas en servicios al público.',
    focus: 'Agua',
  },
  {
    id: 'nom-052-semarnat-2005',
    authority: 'SEMARNAT',
    code: 'NOM-052-SEMARNAT-2005',
    name: 'Identificación de residuos peligrosos',
    description: 'Criterios para identificar, clasificar y enlistar residuos peligrosos.',
    focus: 'Residuos',
  },
  {
    id: 'nom-053-semarnat-1993',
    authority: 'SEMARNAT',
    code: 'NOM-053-SEMARNAT-1993',
    name: 'Prueba PECT',
    description: 'Prueba de extracción de constituyentes tóxicos.',
    focus: 'Residuos',
  },
  {
    id: 'nom-054-semarnat-1993',
    authority: 'SEMARNAT',
    code: 'NOM-054-SEMARNAT-1993',
    name: 'Incompatibilidad de residuos',
    description: 'Determinación de incompatibilidad entre residuos peligrosos.',
    focus: 'Residuos',
  },
  {
    id: 'nom-087-semarnat-ssa1-2002',
    authority: 'SEMARNAT',
    code: 'NOM-087-SEMARNAT-SSA1-2002',
    name: 'Residuos biológico-infecciosos (RPBI)',
    description: 'Manejo de residuos peligrosos biológico-infecciosos.',
    focus: 'Residuos',
  },
  {
    id: 'nom-133-semarnat-2015',
    authority: 'SEMARNAT',
    code: 'NOM-133-SEMARNAT-2015',
    name: 'Bifenilos policlorados (BPC)',
    description: 'Muestreo y análisis de bifenilos policlorados.',
    focus: 'Residuos',
  },
  {
    id: 'nom-161-semarnat-2011',
    authority: 'SEMARNAT',
    code: 'NOM-161-SEMARNAT-2011',
    name: 'Residuos de manejo especial',
    description: 'Clasificación y planes de manejo.',
    focus: 'Residuos',
  },
  {
    id: 'analisis-creti',
    authority: 'SEMARNAT',
    code: 'Análisis CRETI',
    name: 'Caracterización CRETI',
    description: 'Muestreo y análisis de residuos peligrosos.',
    focus: 'Residuos',
  },
  {
    id: 'biologico-infeccioso',
    authority: 'SEMARNAT',
    code: 'Biológico-infeccioso',
    name: 'Análisis biológico-infeccioso',
    description: 'Muestreo y análisis de residuos biológico-infecciosos.',
    focus: 'Residuos',
  },

  // CDMX / SEDEMA — Normativa local (4)
  {
    id: 'nadf-004-ambt-2004',
    authority: 'CDMX / SEDEMA',
    code: 'NADF-004-AMBT-2004 · CDMX',
    name: 'Vibraciones mecánicas',
    description: 'Condiciones de medición y límites de vibraciones mecánicas.',
    focus: 'Atmósfera',
  },
  {
    id: 'nadf-005-ambt-2006',
    authority: 'CDMX / SEDEMA',
    code: 'NADF-005-AMBT-2006 · CDMX',
    name: 'Emisiones sonoras',
    description: 'Medición de emisiones sonoras.',
    focus: 'Atmósfera',
  },
  {
    id: 'nadf-011-ambt-2018',
    authority: 'CDMX / SEDEMA',
    code: 'NADF-011-AMBT-2018 · CDMX',
    name: 'COV en fuentes fijas',
    description: 'Emisiones de COV en fuentes que usan solventes orgánicos.',
    focus: 'Atmósfera',
  },
  {
    id: 'nadf-015-agua-2009',
    authority: 'CDMX / SEDEMA',
    code: 'NADF-015-AGUA-2009 · CDMX',
    name: 'Descargas a drenaje de CDMX',
    description: 'Contaminantes en descargas de procesos y servicios al drenaje.',
    focus: 'Agua',
  },

  // SSA / Salud (1)
  {
    id: 'nom-127-ssa1-2021',
    authority: 'SSA / Salud',
    code: 'NOM-127-SSA1-2021',
    name: 'Calidad del agua potable',
    description: 'Límites permisibles y tratamientos de potabilización.',
    focus: 'Agua',
  },
];
