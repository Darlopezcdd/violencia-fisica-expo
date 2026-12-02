export interface ViolenceType {
  id: string;
  title: string;
  category: 'directa' | 'sutil' | 'restriccion' | 'entorno';
  summary: string;
  examples: string[];
  whyItMatters: string;
}

export interface ViolentometroLevel {
  level: number;
  zone: 'alerta' | 'peligro' | 'emergencia';
  zoneLabel: string;
  title: string;
  behaviors: string[];
  impact: string;
  action: string;
}

export interface CyclePhase {
  id: number;
  name: string;
  shortName: string;
  duration: string;
  whatHappens: string;
  aggressorBehavior: string;
  victimExperience: string;
  keyInsight: string;
}

export interface ImpactCategory {
  id: 'fisicas' | 'psicologicas' | 'sociales' | 'prevencion';
  label: string;
  title: string;
  intro: string;
  points: { heading: string; detail: string }[];
}

export interface MythItem {
  id: string;
  myth: string;
  reality: string;
  evidence: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface HelpLine {
  name: string;
  number: string;
  tel?: string;
  description: string;
  availability: string;
  urgent?: boolean;
}

export interface CountryHelp {
  code: string;
  name: string;
  lines: HelpLine[];
}

export const VIOLENCE_TYPES: ViolenceType[] = [
  {
    id: 'directa',
    title: 'Agresión física directa',
    category: 'directa',
    summary: 'Uso deliberado de la fuerza corporal contra otra persona para causar dolor, daño o sometimiento.',
    examples: [
      'Bofetadas, puñetazos, patadas o codazos',
      'Jalones de cabello, mordeduras o arañazos',
      'Estrangulamiento, asfixia o presión en el cuello',
      'Quemaduras o lesiones con objetos contundentes o cortopunzantes',
    ],
    whyItMatters: 'Cualquier contacto violento vulnera la integridad física, incluso si la lesión no requiere hospitalización.',
  },
  {
    id: 'sutil',
    title: 'Violencia física normalizada o "sutil"',
    category: 'sutil',
    summary: 'Conductas agresivas minimizadas como "bromas", "carácter fuerte" o "disciplina" que suelen ser el inicio de una escalada.',
    examples: [
      'Empujones durante discusiones o "juegos bruscos" no consentidos',
      'Pellizcos, apretones fuertes en brazos o muñecas para intimidar',
      'Golpear la mesa o acercarse invadiendo el espacio físico con amenaza',
      'Castigos corporales hacia niñas, niños o adolescentes',
    ],
    whyItMatters: 'Normalizar estas señales retrasa la búsqueda de ayuda y aumenta el riesgo de agresiones más graves con el tiempo.',
  },
  {
    id: 'restriccion',
    title: 'Contención y privación de libertad',
    category: 'restriccion',
    summary: 'Impedir físicamente que la persona se mueva, salga de un lugar o acceda a auxilio.',
    examples: [
      'Bloquear puertas o pasillos para evitar que la víctima se retire',
      'Encerrar a la persona en una habitación o en la vivienda',
      'Sujetar con fuerza para impedir que pida ayuda o use su teléfono',
      'Retener llaves, documentos o medios de transporte mediante intimidación física',
    ],
    whyItMatters: 'No requiere golpes para ser violencia física: restringir el movimiento anula la autonomía y constituye un delito.',
  },
  {
    id: 'entorno',
    title: 'Violencia contra objetos y negligencia física',
    category: 'entorno',
    summary: 'Daño intencional a pertenencias para infundir miedo, o privación de cuidados básicos vitales.',
    examples: [
      'Lanzar objetos cerca de la persona o romper sus pertenencias personales',
      'Golpear paredes o puertas como advertencia implícita',
      'Impedir el acceso a atención médica, medicamentos, sueño o alimentación',
      'Abandono físico de personas dependientes (menores, adultos mayores o con discapacidad)',
    ],
    whyItMatters: 'Romper objetos transmite el mensaje "tú podrías ser el siguiente"; privar de salud o alimento daña directamente el cuerpo.',
  },
];

export const VIOLENTOMETRO_LEVELS: ViolentometroLevel[] = [
  {
    level: 1,
    zone: 'alerta',
    zoneLabel: 'Zona 1 · Ten cuidado, la violencia aumentará',
    title: 'Señales tempranas y "juegos" bruscos',
    behaviors: [
      'Empujones leves durante desacuerdos',
      'Pellizcos, zamarreos o apretones "jugando"',
      'Invasión intimidante del espacio personal',
    ],
    impact: 'Suelen justificarse como bromas o estrés momentáneo, generando confusión y duda en la víctima.',
    action: 'Pon límites claros de inmediato, nombra la conducta como inaceptable y conversa con alguien de confianza.',
  },
  {
    level: 2,
    zone: 'alerta',
    zoneLabel: 'Zona 1 · Ten cuidado, la violencia aumentará',
    title: 'Intimidación física con el entorno',
    behaviors: [
      'Golpear paredes, mesas o puertas al enojarse',
      'Lanzar objetos o romper pertenencias de la persona',
      'Conducir de forma temeraria para asustar',
    ],
    impact: 'Instala miedo constante: la víctima comienza a evitar temas o ceder para prevenir un estallido.',
    action: 'No lo minimices. Documenta los incidentes y busca orientación profesional o en redes de apoyo.',
  },
  {
    level: 3,
    zone: 'peligro',
    zoneLabel: 'Zona 2 · Reacciona, no te dejes destruir',
    title: 'Restricción y contacto doloroso',
    behaviors: [
      'Sujetar brazos o muñecas con fuerza para impedir que se vaya',
      'Bloquear salidas o encerrar a la persona',
      'Bofetadas, jalones de cabello o empujones contra muebles',
    ],
    impact: 'Existe agresión directa y pérdida de libertad física. El riesgo de escalada rápida es alto.',
    action: 'Activa tu red de apoyo, prepara un plan de seguridad (documentos, llaves, contacto clave) y pide asesoría legal.',
  },
  {
    level: 4,
    zone: 'peligro',
    zoneLabel: 'Zona 2 · Reacciona, no te dejes destruir',
    title: 'Golpes reiterados y lesiones visibles',
    behaviors: [
      'Puñetazos, patadas o golpes en zonas cubiertas por la ropa',
      'Golpear con objetos (cinturones, cables, utensilios)',
      'Impedir ir al médico tras una agresión',
    ],
    impact: 'Daño físico acumulativo, trauma psicológico severo y aislamiento progresivo.',
    action: 'Acude a un centro de salud para valoración y registro médico, y solicita medidas de protección (boleta de auxilio).',
  },
  {
    level: 5,
    zone: 'emergencia',
    zoneLabel: 'Zona 3 · Necesitas ayuda profesional urgente',
    title: 'Riesgo vital inmediato',
    behaviors: [
      'Estrangulamiento, asfixia o presión sobre el cuello',
      'Amenazas o ataques con armas blancas o de fuego',
      'Lesiones graves, pérdida de conciencia o amenaza de muerte',
    ],
    impact: 'Peligro inminente para la vida. El estrangulamiento no fatal es uno de los mayores predictores de homicidio posterior.',
    action: 'Llama de inmediato al 911 o sal a un lugar seguro. Tu vida es prioridad absoluta.',
  },
];

export const CYCLE_PHASES: CyclePhase[] = [
  {
    id: 1,
    name: 'Acumulación de tensión',
    shortName: '1. Tensión',
    duration: 'Días, semanas o meses',
    whatHappens: 'Aumentan los roces, reclamos, hostilidad y pequeñas agresiones físicas o verbales. El ambiente se vuelve tenso e impredecible.',
    aggressorBehavior: 'Se muestra irritable, controlador, intolerante a la frustración y culpa a la víctima de cualquier inconveniente.',
    victimExperience: 'Siente que "camina sobre cáscaras de huevo". Intenta calmar el ambiente, complacer o anticipar disgustos para evitar la explosión.',
    keyInsight: 'Muchas personas creen que si se esfuerzan más podrán evitar el conflicto, pero la responsabilidad es siempre de quien agrede.',
  },
  {
    id: 2,
    name: 'Explosión o incidente agudo',
    shortName: '2. Explosión',
    duration: 'Minutos u horas',
    whatHappens: 'Se descarga la tensión acumulada mediante agresión física directa: golpes, empujones, lanzamiento de objetos o contención violenta.',
    aggressorBehavior: 'Pierde voluntariamente los límites de respeto y ejerce fuerza para imponer control y miedo.',
    victimExperience: 'Shock, terror, dolor físico, sensación de impotencia y parálisis. Es el momento donde suele buscarse ayuda o denunciar.',
    keyInsight: 'Aunque suele durar menos tiempo que las otras fases, es la más peligrosa y suele volverse más intensa con cada repetición.',
  },
  {
    id: 3,
    name: 'Arrepentimiento y "luna de miel"',
    shortName: '3. Luna de miel',
    duration: 'Días o semanas',
    whatHappens: 'Tras la agresión llegan disculpas emotivas, promesas de cambio, regalos, afecto extremo o justificaciones ("no volverá a pasar").',
    aggressorBehavior: 'Minimiza lo ocurrido, promete buscar ayuda o apela a la culpa ("me hiciste perder el control, pero te amo").',
    victimExperience: 'Alivio temporal y esperanza de que la persona cambie. Esto refuerza el vínculo traumático y dificulta mantener una denuncia.',
    keyInsight: 'Esta fase explica por qué salir de una relación violenta no es cuestión de "falta de voluntad": el ciclo confunde y desgasta.',
  },
  {
    id: 4,
    name: 'Calma aparente y reinicio',
    shortName: '4. Calma',
    duration: 'Cada vez más breve',
    whatHappens: 'La rutina parece estabilizarse sin resolver el problema de fondo. Poco a poco reaparecen el control y la irritabilidad.',
    aggressorBehavior: 'Retoma dinámicas de dominio sin asumir cambios estructurales ni acompañamiento terapéutico real.',
    victimExperience: 'Baja la guardia deseando paz, hasta que las señales de tensión vuelven a escalar.',
    keyInsight: 'Sin intervención externa, el ciclo se acelera: la fase de calma se acorta y los episodios violentos se vuelven más frecuentes y graves.',
  },
];

export const IMPACT_CATEGORIES: ImpactCategory[] = [
  {
    id: 'fisicas',
    label: 'Físicas',
    title: 'Consecuencias en la salud física',
    intro: 'El impacto de la violencia física va mucho más allá de los moretones visibles y puede dejar secuelas permanentes.',
    points: [
      {
        heading: 'Lesiones agudas y traumatismos',
        detail: 'Hematomas, fracturas, esguinces, heridas cortantes, traumatismos craneoencefálicos y lesiones internas que a veces no se detectan de inmediato.',
      },
      {
        heading: 'Dolor crónico y trastornos somáticos',
        detail: 'Migrañas recurrentes, dolores musculares persistentes, problemas gastrointestinales, hipertensión e insomnio crónico por estrés sostenido.',
      },
      {
        heading: 'Riesgos en el embarazo y salud reproductiva',
        detail: 'Complicaciones obstétricas, parto prematuro, bajo peso al nacer o pérdida gestacional cuando la agresión ocurre durante el embarazo.',
      },
      {
        heading: 'Discapacidad o riesgo letal',
        detail: 'Daño neurológico, pérdida auditiva o visual, e incremento severo del riesgo mortal ante episodios de estrangulamiento o uso de armas.',
      },
    ],
  },
  {
    id: 'psicologicas',
    label: 'Psicológicas',
    title: 'Huella emocional y neurológica',
    intro: 'Toda violencia física incluye violencia psicológica: el cuerpo recuerda la amenaza incluso cuando las heridas cicatrizan.',
    points: [
      {
        heading: 'Trastorno de Estrés Postraumático (TEPT)',
        detail: 'Recuerdos intrusivos, pesadillas, sobresaltos ante ruidos fuertes y estado permanente de alerta (hipervigilancia).',
      },
      {
        heading: 'Ansiedad, depresión y culpa inducida',
        detail: 'Pérdida de confianza en el propio criterio, vergüenza infundada y agotamiento emocional profundo.',
      },
      {
        heading: 'Dificultad para tomar decisiones',
        detail: 'El estrés tóxico prolongado afecta la concentración, la memoria y la capacidad de planificar una salida en soledad.',
      },
    ],
  },
  {
    id: 'sociales',
    label: 'Sociales',
    title: 'Impacto familiar, escolar y comunitario',
    intro: 'La violencia física nunca queda encerrada entre cuatro paredes: afecta a familias enteras y a la sociedad.',
    points: [
      {
        heading: 'Aislamiento de redes de apoyo',
        detail: 'La víctima suele alejarse de amistades y familia por vergüenza, miedo a represalias o control directo del agresor.',
      },
      {
        heading: 'Niñas, niños y adolescentes testigos',
        detail: 'Crecer presenciando violencia física genera bajo rendimiento escolar, ansiedad y aumenta el riesgo de normalizar la agresión en la adultez.',
      },
      {
        heading: 'Consecuencias académicas y laborales',
        detail: 'Ausentismo por lesiones, pérdida de empleo o abandono de estudios, lo que además profundiza la dependencia económica.',
      },
    ],
  },
  {
    id: 'prevencion',
    label: 'Prevención',
    title: 'Factores de riesgo y cómo prevenirla',
    intro: 'Según el modelo ecológico de la OMS, la violencia física es prevenible actuando en cuatro niveles simultáneos.',
    points: [
      {
        heading: 'Educación emocional y crianza sin golpes',
        detail: 'Enseñar resolución pacífica de conflictos, manejo de la ira y respeto a los límites corporales desde la infancia.',
      },
      {
        heading: 'Desnormalizar los celos y el control',
        detail: 'Cuestionar mitos culturales que confunden posesión con afecto o que justifican el castigo físico como "disciplina".',
      },
      {
        heading: 'Redes comunitarias activas',
        detail: 'Escuelas, universidades, lugares de trabajo y barrios con protocolos claros de detección temprana y acompañamiento sin juicios.',
      },
      {
        heading: 'Acceso efectivo a justicia y salud',
        detail: 'Conocer y difundir las rutas de atención, boletas de auxilio y líneas gratuitas reduce la impunidad y salva vidas.',
      },
    ],
  },
];

export const MYTHS: MythItem[] = [
  {
    id: 'm1',
    myth: '“Si no deja moretones ni sangre, no es violencia física.”',
    reality: 'Falso. Empujar, sujetar con fuerza, impedir el paso, pellizcar o lanzar objetos ya es violencia física.',
    evidence: 'La OMS y las leyes de protección definen la violencia física por el uso de fuerza o intimidación contra el cuerpo, no solo por la marca visible.',
  },
  {
    id: 'm2',
    myth: '“Si la persona sigue ahí, es porque le gusta o quiere.”',
    reality: 'Falso. Permanecer suele deberse al miedo, dependencia económica, hijos en común, aislamiento y el ciclo de la violencia.',
    evidence: 'El momento de mayor riesgo letal para una víctima ocurre precisamente cuando decide separarse sin una red de protección.',
  },
  {
    id: 'm3',
    myth: '“El alcohol o el estrés son la causa de los golpes.”',
    reality: 'Falso. Pueden actuar como detonantes o desinhibidores, pero no causan la violencia por sí solos.',
    evidence: 'Quien agrede elige a quién y cuándo golpear: rara vez pierde el control con su jefe o con la policía, lo hace donde siente poder.',
  },
  {
    id: 'm4',
    myth: '“Es un asunto privado de pareja o familia; nadie debe meterse.”',
    reality: 'Falso. La violencia física es un problema de salud pública y una vulneración de derechos humanos.',
    evidence: 'El silencio del entorno protege al agresor. Una llamada oportuna o una escucha sin juicios puede salvar una vida.',
  },
  {
    id: 'm5',
    myth: '“Solo ocurre en hogares con bajos ingresos o poca educación.”',
    reality: 'Falso. Ocurre en todos los niveles socioeconómicos, edades, géneros y contextos culturales.',
    evidence: 'En sectores con más recursos suele ocultarse mejor tras el silencio social, pero las estadísticas globales confirman su presencia transversal.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'Durante una discusión, alguien bloquea la puerta con su cuerpo para impedir que la otra persona salga de la habitación. ¿Esto cuenta como violencia física?',
    options: [
      'No, porque no hubo golpes ni heridas',
      'Sí, restringir la libertad de movimiento por la fuerza es violencia física',
      'Solo si la discusión dura más de una hora',
    ],
    correctIndex: 1,
    explanation: 'Correcto. Impedir físicamente que alguien se retire vulnera su libertad e integridad corporal, aunque no existan golpes.',
  },
  {
    id: 2,
    question: '¿Qué caracteriza a la fase de "luna de miel" dentro del ciclo de la violencia?',
    options: [
      'El fin definitivo de las agresiones',
      'Disculpas, promesas de cambio y afecto intenso tras un episodio violento',
      'El momento en que la víctima acude al hospital',
    ],
    correctIndex: 1,
    explanation: 'Exacto. Esta fase genera esperanza y confusión, reforzando el vínculo y dificultando que la víctima salga del ciclo sin apoyo.',
  },
  {
    id: 3,
    question: '¿Cuál de estas señales en el Violentómetro indica un riesgo vital inmediato que exige llamar al 911?',
    options: [
      'Estrangulamiento, presión en el cuello o amenazas con armas',
      'Llegar tarde sin avisar',
      'Tener una diferencia de opinión sobre finanzas',
    ],
    correctIndex: 0,
    explanation: 'Correcto. El estrangulamiento y las amenazas con armas representan peligro mortal inminente y requieren intervención de emergencia.',
  },
  {
    id: 4,
    question: 'Una amiga te confiesa que su pareja la empujó contra la pared y le dejó un moretón en el brazo. ¿Cuál es la mejor primera reacción?',
    options: [
      'Preguntarle qué hizo ella para provocarlo',
      'Decirle que se calme y que seguro cambiará pronto',
      'Escucharla sin juzgar, validar que no es su culpa y ofrecerle información de ayuda',
    ],
    correctIndex: 2,
    explanation: 'Muy bien. Escuchar sin culpar ni presionar fortalece la confianza y abre la puerta a que acepte acompañamiento profesional.',
  },
  {
    id: 5,
    question: 'En Ecuador, si presencias una agresión física en curso o alguien está en peligro inmediato, ¿cuál es el número gratuito de emergencia 24/7?',
    options: [
      'ECU 911',
      'Solo se puede acudir en horario de oficina',
      'Únicamente por correo electrónico',
    ],
    correctIndex: 0,
    explanation: 'Exacto. El ECU 911 coordina respuesta inmediata de Policía Nacional, DEVIF y ambulancias las 24 horas en todo el país.',
  },
];

export const ACTION_PROTOCOLS = {
  victima: {
    label: 'Si la vives',
    title: 'Si estás sufriendo violencia física',
    steps: [
      {
        title: 'Prioriza tu seguridad inmediata',
        detail: 'Si hay peligro ahora, sal hacia un lugar público o donde un vecino y llama al 911. Evita quedar encerrada en cocinas o baños sin salida.',
      },
      {
        title: 'No es tu culpa',
        detail: 'Ninguna discusión, error o reclamo justifica un golpe, empujón o encierro. La responsabilidad es 100% de quien agrede.',
      },
      {
        title: 'Registra evidencias de forma segura',
        detail: 'Si puedes, acude a un centro de salud para que quede constancia médica, toma fotos de lesiones y guarda copias con alguien de confianza.',
      },
      {
        title: 'Prepara una salida segura',
        detail: 'Ten a mano cédula, documentos de hijos, algo de dinero, llaves de repuesto y un contacto clave que sepa una palabra señal.',
      },
    ],
  },
  testigo: {
    label: 'Si presencias',
    title: 'Si presencias una agresión',
    steps: [
      {
        title: 'Evalúa el riesgo antes de intervenir',
        detail: 'No te expongas a lesiones graves si el agresor está armado o muy alterado. Tu intervención más efectiva puede ser pedir auxilio inmediato.',
      },
      {
        title: 'Llama al 911 con datos precisos',
        detail: 'Indica dirección exacta, referencias visibles, si hay niños o armas involucradas y mantente en línea hasta que te indiquen.',
      },
      {
        title: 'Acompaña a la víctima cuando sea seguro',
        detail: 'Quédate cerca en un lugar visible, ofrece agua o teléfono para contactar a un familiar y evita interrogarla con juicios.',
      },
    ],
  },
  apoyo: {
    label: 'Cómo ayudar',
    title: 'Cómo apoyar a alguien cercano',
    steps: [
      {
        title: 'Escucha sin juzgar ni culpar',
        detail: 'Usa frases como "te creo", "no mereces esto" y "estoy contigo". Evita preguntar "¿por qué no te vas?".',
      },
      {
        title: 'Respeta sus tiempos y confidencialidad',
        detail: 'Forzar una denuncia sin plan de seguridad puede aumentar el peligro. Ayúdala a explorar opciones seguras.',
      },
      {
        title: 'Ofrece apoyo concreto',
        detail: 'Acompañar a una cita médica, cuidar a sus hijos, guardar copias de documentos o tener su número en marcación rápida hace una gran diferencia.',
      },
    ],
  },
};

export const COUNTRY_HELP: CountryHelp[] = [
  {
    code: 'EC',
    name: 'Ecuador',
    lines: [
      {
        name: 'ECU 911 · Emergencias',
        number: '911',
        tel: '911',
        description: 'Policía Nacional, ambulancia y unidad especializada en violencia intrafamiliar (DEVIF).',
        availability: '24 horas · Gratuito',
        urgent: true,
      },
      {
        name: 'Línea 1800-DELITO',
        number: '1800 335 486',
        tel: '1800335486',
        description: 'Denuncias confidenciales y orientación sobre violencia intrafamiliar y delitos.',
        availability: '24 horas · Confidencial',
      },
      {
        name: 'Ministerio de Salud · Apoyo Psicológico',
        number: '171 (opción 6)',
        tel: '171',
        description: 'Primera ayuda psicológica y derivación a atención en salud mental.',
        availability: 'Gratuito a nivel nacional',
      },
      {
        name: 'Juntas Cantonales y Fiscalía',
        number: 'Boleta de Auxilio',
        description: 'Puedes solicitar medidas administrativas de protección inmediatas sin necesidad de abogado.',
        availability: 'Atención presencial / Unidades Judiciales',
      },
    ],
  },
  {
    code: 'CO',
    name: 'Colombia',
    lines: [
      {
        name: 'Línea de Emergencias',
        number: '123',
        tel: '123',
        description: 'Policía Nacional y atención de emergencias en todo el país.',
        availability: '24 horas · Gratuito',
        urgent: true,
      },
      {
        name: 'Línea Nacional de Orientación a Mujeres',
        number: '155',
        tel: '155',
        description: 'Orientación psicosocial y jurídica frente a violencia intrafamiliar y de género.',
        availability: '24 horas · Confidencial',
      },
      {
        name: 'Fiscalía General de la Nación',
        number: '122',
        tel: '122',
        description: 'Recepción de denuncias por violencia intrafamiliar y lesiones personales.',
        availability: '24 horas',
      },
    ],
  },
  {
    code: 'MX',
    name: 'México',
    lines: [
      {
        name: 'Emergencias Nacionales',
        number: '911',
        tel: '911',
        description: 'Atención policial y médica inmediata ante cualquier agresión física.',
        availability: '24 horas · Gratuito',
        urgent: true,
      },
      {
        name: 'Línea Mujeres / Orientación',
        number: '800 911 2511',
        tel: '8009112511',
        description: 'Apoyo psicológico, legal y canalización a refugios.',
        availability: '24 horas · Confidencial',
      },
    ],
  },
  {
    code: 'PE',
    name: 'Perú',
    lines: [
      {
        name: 'Línea 100 (MIMP)',
        number: '100',
        tel: '100',
        description: 'Orientación, consejería y soporte emocional frente a violencia familiar.',
        availability: '24 horas · Gratuito',
        urgent: true,
      },
      {
        name: 'Policía Nacional del Perú',
        number: '105',
        tel: '105',
        description: 'Intervención policial de emergencia.',
        availability: '24 horas',
      },
    ],
  },
  {
    code: 'INT',
    name: 'Otros países',
    lines: [
      {
        name: 'Argentina · Línea 144',
        number: '144',
        tel: '144',
        description: 'Atención, contención y asesoramiento en situaciones de violencia.',
        availability: '24 horas · Gratuito',
      },
      {
        name: 'España · 016 / 112',
        number: '016',
        tel: '016',
        description: 'Atención a víctimas (no deja rastro en factura). Emergencias: 112.',
        availability: '24 horas · Confidencial',
      },
      {
        name: 'Chile · Fono Orientación',
        number: '1455',
        tel: '1455',
        description: 'Orientación especializada y apoyo en violencia intrafamiliar.',
        availability: '24 horas',
      },
    ],
  },
];
