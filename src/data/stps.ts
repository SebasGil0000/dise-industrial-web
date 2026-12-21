export interface StpsBlock {
  title: string;
  description: string;
}

export const STPS_COVERAGE =
  'Atención a empresas en Toluca, Lerma, Metepec, Tenango del Valle, Santiago Tianguistenco y Atlacomulco. El alcance y las visitas se acuerdan en la propuesta.';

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
