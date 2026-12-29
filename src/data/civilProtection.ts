export type CivilProtectionGroup =
  | 'Programas y análisis'
  | 'Dictámenes técnicos'
  | 'Operación y brigadas';

export interface CivilProtectionService {
  id: string;
  tag: string;
  title: string;
  description: string;
  group: CivilProtectionGroup;
}

export const CIVIL_PROTECTION_SERVICES: CivilProtectionService[] = [
  {
    id: 'pipc',
    tag: 'PROGRAMA',
    title: 'Programa Interno o Específico de Protección Civil (PIPC)',
    description:
      'Elaboración, actualización e integración documental conforme al giro, nivel de riesgo y normatividad estatal o municipal, con acompañamiento hacia el visto bueno.',
    group: 'Programas y análisis',
  },
  {
    id: 'analisis-riesgo-vulnerabilidad',
    tag: 'DIAGNÓSTICO',
    title: 'Análisis de riesgo y vulnerabilidad',
    description:
      'Identificación de amenazas internas y externas del inmueble, evaluación de escenarios críticos y priorización de medidas preventivas.',
    group: 'Programas y análisis',
  },
  {
    id: 'dictamen-electrico',
    tag: 'DICTAMEN',
    title: 'Dictamen eléctrico',
    description:
      'Gestión técnica para evaluación de instalaciones eléctricas, tableros, cableado, protecciones y sistemas de puesta a tierra conforme a requisitos aplicables.',
    group: 'Dictámenes técnicos',
  },
  {
    id: 'dictamen-gas',
    tag: 'DICTAMEN',
    title: 'Dictamen de gas (LP o Natural)',
    description:
      'Gestión técnica para revisión de instalaciones de aprovechamiento de gas LP o natural, líneas, válvulas y prevención de fugas.',
    group: 'Dictámenes técnicos',
  },
  {
    id: 'dictamen-estructural',
    tag: 'DICTAMEN',
    title: 'Dictamen estructural',
    description:
      'Coordinación de valoración estructural del inmueble y elementos soportantes para respaldar seguridad de operación ante la autoridad.',
    group: 'Dictámenes técnicos',
  },
  {
    id: 'simulacros-operativos',
    tag: 'OPERACIÓN',
    title: 'Planeación y ejecución de simulacros',
    description:
      'Diseño de escenarios (sismo, incendio o fuga), coordinación en campo, medición de tiempos de evacuación y reporte de evidencias.',
    group: 'Operación y brigadas',
  },
  {
    id: 'entrenamiento-brigadas',
    tag: 'BRIGADAS',
    title: 'Entrenamiento táctico de brigadas',
    description:
      'Capacitación práctica en primeros auxilios, combate de incendios, evacuación, búsqueda y rescate adaptada a tu centro de trabajo.',
    group: 'Operación y brigadas',
  },
];
