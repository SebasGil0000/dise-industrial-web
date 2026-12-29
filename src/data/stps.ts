export interface StpsBlock {
  title: string;
  description: string;
}

export type StpsCategory =
  | 'Seguridad'
  | 'Salud'
  | 'Organización'
  | 'Específicas';

export interface StpsCategoryTab {
  id: 'ALL' | StpsCategory;
  label: string;
  subtitle: string;
}

export interface StpsNorm {
  id: string;
  code: string;
  name: string;
  description: string;
  category: StpsCategory;
}

export const STPS_COVERAGE =
  'Cobertura en toda la República Mexicana para consultoría y cumplimiento NOM-STPS. El alcance y las visitas técnicas se acuerdan en cada propuesta.';

export const STPS_PILLARS: StpsBlock[] = [
  {
    title: 'Diagnóstico de cumplimiento',
    description:
      'Revisión de información y condiciones del centro de trabajo para identificar obligaciones aplicables y brechas documentales u operativas.',
  },
  {
    title: 'Organización de evidencias',
    description:
      'Orientación para preparar o actualizar programas, procedimientos y registros dentro del alcance contratado.',
  },
  {
    title: 'Acompañamiento técnico',
    description:
      'Seguimiento del plan de acción y revisión de avances para apoyar la atención de auditorías y necesidades de seguridad e higiene.',
  },
];

export const STPS_DELIVERABLES: StpsBlock[] = [
  {
    title: 'Matriz de obligaciones',
    description:
      'Obligaciones identificadas y evidencia requerida para el centro de trabajo evaluado.',
  },
  {
    title: 'Informe de brechas',
    description:
      'Hallazgos documentales y operativos con prioridades claras de atención.',
  },
  {
    title: 'Plan de acción',
    description:
      'Actividades, responsables y fechas para organizar la implementación y el seguimiento.',
  },
];

export const STPS_DISCLAIMER =
  'Los estudios, dictámenes y capacitaciones que se requieran se cotizan conforme a su alcance. La consultoría no sustituye las autorizaciones de la autoridad ni garantiza un resultado de inspección.';

export const STPS_CATEGORY_TABS: StpsCategoryTab[] = [
  { id: 'ALL', label: 'Todas', subtitle: 'Catálogo completo (35)' },
  { id: 'Seguridad', label: 'Seguridad', subtitle: 'Instalaciones y riesgos físicos (13)' },
  { id: 'Salud', label: 'Salud', subtitle: 'Higiene, ergonomía y psicosocial (10)' },
  { id: 'Organización', label: 'Organización', subtitle: 'Comisiones, señales y gestión (7)' },
  { id: 'Específicas', label: 'Específicas', subtitle: 'Sectores especializados (5)' },
];

export const STPS_NORMS: StpsNorm[] = [
  // Seguridad (13)
  {
    id: 'nom-001-stps-2008',
    code: 'NOM-001-STPS-2008',
    name: 'Edificios, locales e instalaciones',
    description: 'Condiciones de seguridad en infraestructura, pisos, techos, escaleras y áreas del centro de trabajo.',
    category: 'Seguridad',
  },
  {
    id: 'nom-002-stps-2010',
    code: 'NOM-002-STPS-2010',
    name: 'Prevención y protección contra incendios',
    description: 'Clasificación de riesgo de incendio, plan de atención a emergencias, extintores y brigadas.',
    category: 'Seguridad',
  },
  {
    id: 'nom-004-stps-1999',
    code: 'NOM-004-STPS-1999',
    name: 'Maquinaria y equipo',
    description: 'Sistemas de protección, dispositivos de seguridad y programa de mantenimiento preventivo.',
    category: 'Seguridad',
  },
  {
    id: 'nom-005-stps-1998',
    code: 'NOM-005-STPS-1998',
    name: 'Sustancias químicas peligrosas',
    description: 'Condiciones de seguridad e higiene para el manejo, transporte y almacenamiento de químicos.',
    category: 'Seguridad',
  },
  {
    id: 'nom-006-stps-2023',
    code: 'NOM-006-STPS-2023',
    name: 'Almacenamiento y manejo de materiales',
    description: 'Procedimientos seguros para operación de maquinaria de carga, estiba y almacenes.',
    category: 'Seguridad',
  },
  {
    id: 'nom-009-stps-2011',
    code: 'NOM-009-STPS-2011',
    name: 'Trabajos en altura',
    description: 'Medidas preventivas, autorizaciones, sistemas contra caídas y plan de rescate.',
    category: 'Seguridad',
  },
  {
    id: 'nom-020-stps-2011',
    code: 'NOM-020-STPS-2011',
    name: 'Recipientes sujetos a presión y calderas',
    description: 'Clasificación, expedientes técnicos, pruebas y requisitos de operación segura.',
    category: 'Seguridad',
  },
  {
    id: 'nom-022-stps-2015',
    code: 'NOM-022-STPS-2015',
    name: 'Electricidad estática',
    description: 'Control de cargas estáticas, sistemas de puesta a tierra y protección contra descargas atmosféricas.',
    category: 'Seguridad',
  },
  {
    id: 'nom-027-stps-2008',
    code: 'NOM-027-STPS-2008',
    name: 'Actividades de soldadura y corte',
    description: 'Análisis de riesgos, autorizaciones y medidas preventivas para trabajos en caliente.',
    category: 'Seguridad',
  },
  {
    id: 'nom-029-stps-2011',
    code: 'NOM-029-STPS-2011',
    name: 'Mantenimiento de instalaciones eléctricas',
    description: 'Plan de trabajo, bloqueo y etiquetado, diagramas unifilares y medidas de seguridad eléctrica.',
    category: 'Seguridad',
  },
  {
    id: 'nom-031-stps-2011',
    code: 'NOM-031-STPS-2011',
    name: 'Construcción',
    description: 'Gestión de seguridad y salud en obras pequeñas, medianas y grandes.',
    category: 'Seguridad',
  },
  {
    id: 'nom-033-stps-2015',
    code: 'NOM-033-STPS-2015',
    name: 'Trabajos en espacios confinados',
    description: 'Clasificación de espacios, monitoreo atmosférico, permisos de entrada y rescate.',
    category: 'Seguridad',
  },
  {
    id: 'nom-034-stps-2016',
    code: 'NOM-034-STPS-2016',
    name: 'Trabajadores con discapacidad',
    description: 'Condiciones de accesibilidad, señalización y plan de atención a emergencias incluyente.',
    category: 'Seguridad',
  },

  // Salud (10)
  {
    id: 'nom-010-stps-2014',
    code: 'NOM-010-STPS-2014',
    name: 'Agentes químicos contaminantes',
    description: 'Reconocimiento, evaluación y control de exposición laboral a contaminantes químicos.',
    category: 'Salud',
  },
  {
    id: 'nom-011-stps-2001',
    code: 'NOM-011-STPS-2001',
    name: 'Ruido laboral',
    description: 'Programa de conservación de la audición y seguimiento de niveles de exposición al ruido.',
    category: 'Salud',
  },
  {
    id: 'nom-012-stps-2012',
    code: 'NOM-012-STPS-2012',
    name: 'Radiaciones ionizantes',
    description: 'Requisitos de seguridad, dosimetría y control en centros con fuentes ionizantes.',
    category: 'Salud',
  },
  {
    id: 'nom-013-stps-1993',
    code: 'NOM-013-STPS-1993',
    name: 'Radiaciones no ionizantes',
    description: 'Medidas preventivas y control de exposición a campos electromagnéticos, láser o UV.',
    category: 'Salud',
  },
  {
    id: 'nom-014-stps-2000',
    code: 'NOM-014-STPS-2000',
    name: 'Presiones ambientales anormales',
    description: 'Condiciones de seguridad e higiene en actividades con presiones altas o bajas.',
    category: 'Salud',
  },
  {
    id: 'nom-015-stps-2001',
    code: 'NOM-015-STPS-2001',
    name: 'Condiciones térmicas extremas',
    description: 'Control y vigilancia de la salud ante exposición a temperaturas elevadas o abatidas.',
    category: 'Salud',
  },
  {
    id: 'nom-024-stps-2001',
    code: 'NOM-024-STPS-2001',
    name: 'Vibraciones',
    description: 'Programa de prevención de alteraciones a la salud por vibraciones cuerpo entero o mano-brazo.',
    category: 'Salud',
  },
  {
    id: 'nom-025-stps-2008',
    code: 'NOM-025-STPS-2008',
    name: 'Iluminación en centros de trabajo',
    description: 'Cumplimiento de niveles mínimos de iluminación, factor de reflexión y mantenimiento.',
    category: 'Salud',
  },
  {
    id: 'nom-035-stps-2018',
    code: 'NOM-035-STPS-2018',
    name: 'Factores de riesgo psicosocial',
    description: 'Identificación, análisis, prevención y política de entorno organizacional favorable.',
    category: 'Salud',
  },
  {
    id: 'nom-036-1-stps-2018',
    code: 'NOM-036-1-STPS-2018',
    name: 'Riesgo ergonómico — Manejo manual de cargas',
    description: 'Evaluación ergonómica y medidas preventivas para levantamiento, empuje y arrastre.',
    category: 'Salud',
  },

  // Organización (7)
  {
    id: 'nom-017-stps-2024',
    code: 'NOM-017-STPS-2024',
    name: 'Equipo de protección personal',
    description: 'Análisis de riesgos por puesto de trabajo, matriz de selección, uso y reposición.',
    category: 'Organización',
  },
  {
    id: 'nom-018-stps-2015',
    code: 'NOM-018-STPS-2015',
    name: 'Sistema armonizado de sustancias químicas (SGA)',
    description: 'Hojas de datos de seguridad, señalización y comunicación de peligros químicos.',
    category: 'Organización',
  },
  {
    id: 'nom-019-stps-2011',
    code: 'NOM-019-STPS-2011',
    name: 'Comisiones de seguridad e higiene',
    description: 'Constitución, programa anual de recorridos, actas de verificación e investigación de incidentes.',
    category: 'Organización',
  },
  {
    id: 'nom-026-stps-2008',
    code: 'NOM-026-STPS-2008',
    name: 'Colores, señales y tuberías',
    description: 'Señalización de seguridad e higiene e identificación de riesgos por fluidos en tuberías.',
    category: 'Organización',
  },
  {
    id: 'nom-028-stps-2012',
    code: 'NOM-028-STPS-2012',
    name: 'Procesos y equipos críticos con químicos',
    description: 'Sistema de administración de seguridad para procesos con sustancias químicas peligrosas.',
    category: 'Organización',
  },
  {
    id: 'nom-030-stps-2009',
    code: 'NOM-030-STPS-2009',
    name: 'Servicios preventivos de seguridad y salud',
    description: 'Diagnóstico integral y programa de seguridad y salud en el trabajo del centro laboral.',
    category: 'Organización',
  },
  {
    id: 'nom-037-stps-2023',
    code: 'NOM-037-STPS-2023',
    name: 'Teletrabajo',
    description: 'Política de teletrabajo, lista de verificación de condiciones y prevención de riesgos remotos.',
    category: 'Organización',
  },

  // Específicas (5)
  {
    id: 'nom-003-stps-2023',
    code: 'NOM-003-STPS-2023',
    name: 'Actividades agrícolas',
    description: 'Seguridad y salud en el uso de insumos fitosanitarios, maquinaria y procesos agrícolas.',
    category: 'Específicas',
  },
  {
    id: 'nom-008-stps-2013',
    code: 'NOM-008-STPS-2013',
    name: 'Aprovechamiento forestal y aserraderos',
    description: 'Condiciones de seguridad e higiene en operaciones forestales maderables y aserrío.',
    category: 'Específicas',
  },
  {
    id: 'nom-016-stps-2001',
    code: 'NOM-016-STPS-2001',
    name: 'Operación y mantenimiento de ferrocarriles',
    description: 'Requisitos técnicos de seguridad para instalaciones, maniobras y equipos ferroviarios.',
    category: 'Específicas',
  },
  {
    id: 'nom-023-stps-2012',
    code: 'NOM-023-STPS-2012',
    name: 'Minas subterráneas y a cielo abierto',
    description: 'Gestión de riesgos, ventilación y condiciones de seguridad en operaciones mineras.',
    category: 'Específicas',
  },
  {
    id: 'nom-032-stps-2008',
    code: 'NOM-032-STPS-2008',
    name: 'Minas subterráneas de carbón',
    description: 'Disposiciones específicas para prevención de riesgos en minería subterránea de carbón.',
    category: 'Específicas',
  },
];
