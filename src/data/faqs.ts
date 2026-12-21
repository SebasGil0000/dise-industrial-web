export interface FaqItem {
  question: string;
  answer: string;
}

export const GENERAL_FAQS: FaqItem[] = [
  {
    question: '¿Qué información necesitan para preparar una propuesta?',
    answer:
      'Ubicación de la planta, giro, número aproximado de trabajadores, procesos y la necesidad que deseas atender. Puedes empezar con una descripción breve.',
  },
  {
    question: '¿Pueden apoyar si todavía no sé qué normas aplican?',
    answer:
      'Podemos proponer un diagnóstico de aplicabilidad. Las obligaciones se determinan según las características del centro de trabajo y sus procesos.',
  },
  {
    question: '¿La atención es presencial o a distancia?',
    answer:
      'Se define según la necesidad. La revisión documental puede combinarse con visitas cuando el alcance del proyecto lo requiera.',
  },
  {
    question: '¿Cuánto cuesta y cuánto tiempo toma?',
    answer:
      'Depende del tamaño del centro de trabajo, procesos, información disponible y actividades requeridas. Recibirás una propuesta antes de contratar.',
  },
];
