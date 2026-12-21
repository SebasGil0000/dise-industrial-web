export interface TrainingCategory {
  id: string;
  label: string;
  courses: string[];
}

export const TRAINING_CATEGORIES: TrainingCategory[] = [
  {
    id: 'stps',
    label: 'Seguridad y STPS',
    courses: [
      'Inducción de seguridad y salud en el trabajo',
      'NOM-017: selección y uso de equipo de protección',
      'NOM-035: factores de riesgo psicosocial',
      'NOM-036-1: manejo manual de cargas',
      'Normas de seguridad NOM-STPS',
      'Legislación en seguridad, salud y medio ambiente',
    ],
  },
  {
    id: 'riesgo',
    label: 'Trabajos de riesgo',
    courses: [
      'Trabajo seguro en alturas',
      'Entrada y trabajo en espacios confinados',
      'Bloqueo, candadeo y etiquetado (LOTO)',
      'Riesgo eléctrico',
      'Corte, soldadura y trabajos en caliente',
      'Seguridad en recipientes sujetos a presión',
    ],
  },
  {
    id: 'equipos',
    label: 'Equipos',
    courses: [
      'Manejo seguro de montacargas',
      'Grúas viajeras e izaje de cargas',
      'Plataformas elevadoras',
      'Manejo y almacenamiento seguro de materiales',
      'Seguridad en herramientas manuales y de poder',
      'Supervisión y cultura de seguridad',
    ],
  },
  {
    id: 'emergencias',
    label: 'Emergencias',
    courses: [
      'Brigadas de combate de incendios',
      'Primeros auxilios',
      'Evacuación, búsqueda y rescate',
      'Manejo y uso de extintores',
      'Manejo seguro de sustancias químicas',
      'Residuos peligrosos y gestión ambiental',
    ],
  },
  {
    id: 'logistica',
    label: 'Logística',
    courses: [
      'CTPAT: criterios mínimos de seguridad',
      'Seguridad patrimonial y control de accesos',
      'Operador Económico Autorizado (OEA)',
      'Seguridad integral en almacenes y CEDIS',
      'Baterías de ion-litio: riesgos y respuesta',
      'Seguridad en sistemas automatizados',
    ],
  },
  {
    id: 'liderazgo',
    label: 'Gestión y liderazgo',
    courses: [
      'Auditor interno ISO 45001',
      'Investigación de accidentes y causa raíz',
      'Indicadores EHS',
      'Ergonomía en almacenes y CEDIS',
      'Prevención de violencia laboral',
      'Liderazgo y gestión de riesgos psicosociales',
    ],
  },
];
