import type { ScriptedAnswer } from './types';

/** Follow-up answers for food, workforce and college questions. */
export const programFollowUpAnswers: ScriptedAnswer[] = [
  {
    id: 'ans-food-proof-of-address',
    topic: 'food',
    question: {
      en: 'Do I need to show proof of address?',
      es: '¿Debo mostrar comprobante de domicilio?'
    },
    answer: {
      en: `Requirements vary by food distribution site, so I can't say that proof of address is never needed. Use Second Harvest's Food Locator to find a current location, then check its listing or contact the organization directly to ask what, if anything, to bring before visiting.`,
      es: `Los requisitos varían según el lugar de distribución, así que no puedo decir que nunca se necesite comprobante de domicilio. Usa el Localizador de Alimentos de Second Harvest para encontrar un lugar y revisa su información o comunícate directamente con la organización para preguntar qué debes llevar, si acaso, antes de ir.`
    },
    context: [
      { en: 'Food access', es: 'Acceso a alimentos' },
      { en: 'Confirm site requirements', es: 'Confirma los requisitos del lugar' }
    ],
    links: [
      {
        label: { en: 'Second Harvest — find food near you', es: 'Second Harvest — encuentra alimentos cerca' },
        source: { en: 'Second Harvest of Silicon Valley', es: 'Second Harvest of Silicon Valley' },
        url: 'https://www.shfb.org/get-food/'
      }
    ],
    nextStep: {
      title: { en: 'Confirm the document policy before you go', es: 'Confirma la política de documentos antes de ir' },
      detail: {
        en: 'Requirements differ by site. Confirm them with the organization before you visit.',
        es: 'Los requisitos varían según el lugar. Confírmalos con la organización antes de ir.'
      },
      actions: [
        {
          id: 'food-address-save',
          kind: 'save-plan',
          label: { en: 'Save the Second Harvest food locator', es: 'Guardar el buscador de alimentos de Second Harvest' },
          resourceId: 'res-food-1'
        },
        {
          id: 'food-address-site',
          kind: 'open-link',
          label: { en: 'Open Second Harvest Food Locator', es: 'Abrir el Localizador de Alimentos de Second Harvest' },
          url: 'https://www.shfb.org/get-food/'
        }
      ]
    },
    resourceIds: ['res-food-1'],
    followUpIds: ['ans-food-diapers-formula', 'ans-food-greeting-desk-roleplay']
  },
  {
    id: 'ans-food-diapers-formula',
    topic: 'food',
    question: {
      en: 'Are diapers or infant formula available?',
      es: '¿Tienen pañales o leche infantil?'
    },
    answer: {
      en: "For infant formula, contact your local WIC office to ask about eligibility and available formula. For diapers, ask a diaper bank or family resource center about sizes, pickup times, and availability before visiting.",
      es: "Para conseguir fórmula infantil, pregunta en la oficina local de WIC sobre los requisitos y la fórmula disponible. Para conseguir pañales, pregunta en un banco de pañales o centro de recursos familiares qué tallas tienen y cuándo puedes recogerlos."
    },
    context: [
      { en: 'Food access', es: 'Acceso a alimentos' }
    ],
    links: [
      {
        label: { en: 'Santa Clara County WIC', es: 'WIC del Condado de Santa Clara' },
        source: { en: 'Santa Clara County Public Health', es: 'Salud Pública del Condado de Santa Clara' },
        url: 'https://publichealth.sccgov.org/services/women-infants-and-children-wic'
      }
    ],
    nextStep: {
      title: { en: 'Ask WIC about eligibility and services', es: 'Pregunta a WIC sobre requisitos y servicios' },
      detail: {
        en: 'Contact Santa Clara County WIC to ask about eligibility and current nutrition services.',
        es: 'Comunícate con WIC del Condado de Santa Clara para preguntar sobre requisitos y servicios de nutrición actuales.'
      },
      actions: [
        {
          id: 'food-baby-wic',
          kind: 'open-link',
          label: { en: 'Open Santa Clara County WIC', es: 'Abrir WIC del Condado de Santa Clara' },
          url: 'https://publichealth.sccgov.org/services/women-infants-and-children-wic'
        }
      ]
    },
    resourceIds: [],
    followUpIds: ['ans-food-greeting-desk-roleplay', 'ans-food-proof-of-address']
  },
  {
    id: 'ans-food-greeting-desk-roleplay',
    topic: 'food',
    question: {
      en: 'Roleplay the greeting desk conversation with me',
      es: 'Ensayar la conversación en la mesa de bienvenida'
    },
    answer: {
      en: `This is a fictional practice script, not a confirmed pantry intake process or policy. When contacting a real food distribution site, ask what is currently available, whether identification or other documents are requested, and what hours apply:

**You:** “Hello, I’m looking for food assistance for my household. Could you tell me what is available and what I need to know before visiting?”
**Staff:** “I can explain the current details for this location.”
**You:** “Do you require identification or other documents, and what are your current hours?”

You can adapt the wording. Confirm the answers with the organization; this example does not promise that any location has food or accepts a particular document.`,
      es: `Este es un guion ficticio para practicar; no es un proceso ni una política confirmada de una despensa. Cuando te comuniques con un lugar real de distribución de alimentos, pregunta qué hay disponible actualmente, si solicitan identificación u otros documentos y cuáles son los horarios:

**Tú:** “Hola, busco ayuda de alimentos para mi hogar. ¿Podrían decirme qué hay disponible y qué debo saber antes de ir?”
**Personal:** “Puedo explicarte los detalles actuales de este lugar.”
**Tú:** “¿Piden identificación u otros documentos y cuáles son sus horarios actuales?”

Puedes adaptar las palabras. Confirma la información con la organización; este ejemplo no garantiza que haya comida en un lugar ni que acepten un documento específico.`
    },
    context: [
      { en: 'Practice call', es: 'Llamada de práctica' },
      { en: 'Confirm site requirements', es: 'Confirma los requisitos del lugar' }
    ],
    links: [
      {
        label: { en: 'Second Harvest — Food Locator', es: 'Second Harvest — Localizador de Alimentos' },
        source: { en: 'Second Harvest of Silicon Valley', es: 'Second Harvest of Silicon Valley' },
        url: 'https://www.shfb.org/get-food/'
      }
    ],
    nextStep: {
      title: { en: 'Prepare questions for the distribution site', es: 'Prepara preguntas para el lugar de distribución' },
      detail: {
        en: 'Ask about current availability, hours, and requirements; this practice example does not confirm a specific site’s process.',
        es: 'Pregunta sobre disponibilidad, horarios y requisitos actuales; este ejemplo no confirma el proceso de un lugar específico.'
      },
      actions: [
        {
          id: 'food-roleplay-save',
          kind: 'save-plan',
          label: { en: 'Save the Second Harvest food locator', es: 'Guardar el buscador de alimentos de Second Harvest' },
          resourceId: 'res-food-1'
        },
        {
          id: 'food-roleplay-site',
          kind: 'open-link',
          label: { en: 'Open Second Harvest Food Locator', es: 'Abrir el Localizador de Alimentos de Second Harvest' },
          url: 'https://www.shfb.org/get-food/'
        }
      ]
    },
    resourceIds: ['res-food-1'],
    followUpIds: ['ans-food-diapers-formula', 'ans-roleplay-nervous-start']
  },
  {
    id: 'ans-work-edd-impact',
    topic: 'work',
    question: {
      en: 'Will this affect my weekly EDD unemployment check?',
      es: '¿Afectará mis cheques de desempleo semanales?'
    },
    answer: {
      en: `**It depends on EDD's decision about California Training Benefits (CTB).** If approved, you must continue certifying for benefits, and EDD says you may not have to be available for work or look for work while in approved training. Contact EDD as soon as possible if interested; report your training start during the week it begins and follow any EDD requests. A training extension has an additional deadline, so check EDD's current rules. Do not assume approval or continued payments.`,
      es: `**Depende de la decisión del EDD sobre California Training Benefits (CTB).** Si te aprueban, debes seguir certificando tus beneficios; el EDD indica que quizá no tengas que estar disponible para trabajar ni buscar trabajo mientras participas en capacitación aprobada. Comunícate con el EDD lo antes posible si te interesa; informa cuándo comienza la capacitación durante la semana de inicio y responde a cualquier solicitud del EDD. La extensión de capacitación tiene un plazo adicional; consulta las reglas actuales. No des por sentada la aprobación ni la continuidad de pagos.`
    },
    context: [
      { en: 'EDD weekly benefits', es: 'Beneficios semanales del EDD' },
    ],
    links: [
      {
        label: { en: 'EDD — California Training Benefits', es: 'EDD — Beneficios de Capacitación de California' },
        source: { en: 'California Employment Development Department', es: 'Departamento de Desarrollo del Empleo de California' },
        url: 'https://edd.ca.gov/en/unemployment/California_Training_Benefits/'
      },
      {
        label: { en: 'EDD unemployment claims', es: 'Solicitudes de desempleo del EDD' },
        source: { en: 'California Employment Development Department', es: 'Departamento de Desarrollo del Empleo de California' },
        url: 'https://edd.ca.gov/en/unemployment/'
      }
    ],
    nextStep: {
      title: { en: 'Ask EDD about CTB before classes start', es: 'Pregunta al EDD por CTB antes de empezar clases' },
      detail: {
        en: 'Only EDD can determine whether CTB applies to your claim. Review the current rules and contact EDD promptly.',
        es: 'Solo el EDD puede determinar si CTB aplica a tu reclamo. Revisa las reglas actuales y comunícate con el EDD pronto.'
      },
      actions: [
        {
          id: 'work-edd-link',
          kind: 'open-link',
          label: { en: 'Open EDD training benefits page', es: 'Abrir la página de beneficios de capacitación' },
          url: 'https://edd.ca.gov/en/unemployment/California_Training_Benefits/'
        },
        {
          id: 'work-edd-save',
          kind: 'save-plan',
          label: { en: 'Save retraining program to my plan', es: 'Guardar el programa en mi plan' },
          resourceId: 'res-work-1'
        }
      ]
    },
    resourceIds: ['res-work-1'],
    followUpIds: ['ans-work-evening-classes', 'ans-work-interview-practice']
  },
  {
    id: 'ans-work-evening-classes',
    topic: 'work',
    question: {
      en: 'Are evening classes available for adults?',
      es: '¿Hay clases nocturnas para adultos?'
    },
    answer: {
      en: "Some colleges and training providers offer evening sections. Search the class schedule for the course and term you want, then ask which sessions require attendance and whether labs or exams take place during the day.",
      es: "Algunos colegios y centros de capacitación ofrecen clases nocturnas. Busca el curso en el horario del período que te interesa. Pregunta qué sesiones requieren asistencia y si hay laboratorios o exámenes durante el día."
    },
    context: [],
    nextStep: {
      title: { en: 'Check the class schedule', es: 'Consulta el horario del curso' },
      detail: { en: 'Check meeting times for every required section before enrolling.', es: 'Confirma los horarios de todas las secciones obligatorias antes de inscribirte.' },
      actions: []
    },
    followUpIds: ['ans-ew-support-shortcert']
  },
  {
    id: 'ans-work-interview-practice',
    topic: 'work',
    question: {
      en: 'Practice interview with a career navigator',
      es: 'Practicar entrevista con un asesor laboral'
    },
    answer: {
      en: `Try these questions aloud. Choose examples from work, school, volunteering, caregiving, or a project you know well.

**“Tell me about yourself.”** Name one skill the role calls for, give a brief example of when you used it, and explain why you want to use it in this job.

**“Tell me about a problem you solved.”** Pick one real situation. What went wrong? What did you personally do? Finish with what changed or what you learned.

**“How do you handle competing priorities?”** Describe a time two things needed your attention. Explain how you decided what came first and how you let others know what to expect.`,
      es: `Practica estas preguntas en voz alta. Puedes usar ejemplos del trabajo, los estudios, el voluntariado, el cuidado de otras personas o un proyecto que conozcas bien.

**«Cuéntame sobre ti».** Menciona una habilidad que requiera el puesto, da un ejemplo breve de cuándo la usaste y explica por qué te interesa aplicarla en este trabajo.

**«Cuéntame de un problema que resolviste».** Elige una situación real. ¿Qué salió mal? ¿Qué hiciste tú? Termina contando qué cambió o qué aprendiste.

**«¿Cómo decides qué hacer primero?»** Recuerda una ocasión en que dos tareas necesitaban tu atención. Explica cómo elegiste una y cómo comunicaste a otras personas cuándo podrías atender la otra.`
    },
    context: [
      { en: 'Interview practice', es: 'Práctica de entrevista' },
      { en: 'Career navigator', es: 'Asesor laboral' }
    ],
    nextStep: {
      title: { en: 'Practice one answer and ask for feedback', es: 'Practica una respuesta y pide comentarios' },
      detail: {
        en: 'Ask a career navigator or someone you trust to listen. Then ask, “What did you hear me do, and was the result clear?” Use their answer to decide which detail to add or shorten.',
        es: 'Pide a un asesor laboral o a alguien de confianza que te escuche. Luego pregunta: «¿Qué entendiste que hice yo? ¿Quedó claro el resultado?». Usa sus comentarios para decidir qué detalle añadir o resumir.'
      },
      actions: []
    },
    followUpIds: []
  },
  {
    id: 'ans-college-fafsa-vs-cadaa',
    topic: 'college',
    question: {
      en: 'How do I know whether to submit CADAA or FAFSA?',
      es: '¿Cómo sé si me corresponde CADAA o FAFSA?'
    },
    answer: {
      en: "If you are eligible for federal student aid, use FAFSA to apply for federal grants, work-study, and loans. California also uses FAFSA for state aid. Eligible students who cannot receive federal aid can use CADAA for California and college aid. Students from mixed-status families may also choose CADAA for state and institutional aid. A financial aid counselor can help you decide which application to file.",
      es: "Si puedes recibir ayuda federal, usa la FAFSA para solicitar becas federales, empleo estudiantil y préstamos. California también usa la FAFSA para la ayuda estatal. Los estudiantes elegibles que no pueden recibir ayuda federal pueden usar la CADAA para la ayuda estatal e institucional. Los estudiantes de familias de estatus migratorio mixto también pueden elegir la CADAA para esa ayuda. Un asesor de ayuda financiera puede ayudarte a elegir el formulario."
    },
    context: [
      { en: 'College goal', es: 'Meta universitaria' },
      { en: 'Cost & financial aid', es: 'Costo y ayuda financiera' },
      { en: 'Mixed-status family', es: 'Familia de estatus mixto' }
    ],
    links: [
      {
        label: { en: 'Federal Student Aid (FAFSA)', es: 'Ayuda Federal Estudiantil (FAFSA)' },
        source: { en: 'U.S. Department of Education', es: 'Departamento de Educación de EE. UU.' },
        url: 'https://studentaid.gov/'
      },
      {
        label: { en: 'California Dream Act Application', es: 'Solicitud de la Ley Dream de California' },
        source: { en: 'California Student Aid Commission', es: 'Comisión de Ayuda Estudiantil de California' },
        url: 'https://dream.csac.ca.gov/'
      }
    ],
    nextStep: {
      title: { en: 'Confirm your route with a financial aid advisor', es: 'Confirma tu ruta con un asesor de ayuda financiera' },
      detail: {
        en: 'Ask which application fits your circumstances; eligibility decisions come from the official aid program.',
        es: 'Pregunta cuál solicitud corresponde a tus circunstancias; la decisión de elegibilidad corresponde al programa oficial.'
      },
      actions: [
        {
          id: 'college-aid-link',
          kind: 'open-link',
          label: { en: 'Open CADAA application', es: 'Abrir la solicitud CADAA' },
          url: 'https://dream.csac.ca.gov/'
        },
        {
          id: 'college-aid-save',
          kind: 'save-plan',
          label: { en: 'Save College Promise to my plan', es: 'Guardar College Promise en mi plan' },
          resourceId: 'res-work-3'
        }
      ]
    },
    resourceIds: ['res-work-3'],
    followUpIds: ['ans-college-campus-help', 'ans-college-promise-requirements']
  },
  {
    id: 'ans-college-campus-help',
    topic: 'college',
    question: {
      en: 'Can I visit a campus clinic for 1-on-1 help?',
      es: '¿Hay asesoría personalizada en el campus?'
    },
    answer: {
      en: `If you mean one-on-one financial aid or counseling help, contact the college office directly; this is not a medical clinic. Appointment and drop-in formats vary by campus and date. Ask the college what to bring and whether help with FAFSA, CADAA, or Promise programs is available.`,
      es: `Si te refieres a asesoría individual de ayuda financiera o académica, comunícate directamente con la oficina del colegio; no es una clínica médica. Las citas y la atención sin cita varían según el campus y la fecha. Pregunta qué debes llevar y si ofrecen ayuda con FAFSA, CADAA o programas Promise.`
    },
    context: [
      { en: 'College goal', es: 'Meta universitaria' },
      { en: '1-on-1 advising', es: 'Asesoría personalizada' },
      { en: 'Cost & financial aid', es: 'Costo y ayuda financiera' }
    ],
    nextStep: {
      title: { en: 'Contact your college’s financial aid office about one-on-one help', es: 'Pregunta en la oficina de ayuda financiera de tu colegio por la atención individual' },
      detail: {
        en: 'Ask how to meet with an adviser and what to bring. Cash for College workshops also offer free help with FAFSA or CADAA.',
        es: 'Pregunta cómo reunirte con un asesor y qué llevar. Los talleres Cash for College también ofrecen ayuda gratuita con la FAFSA o la CADAA.'
      },
      actions: [{
        id: 'college-campus-workshop',
        kind: 'open-link',
        label: { en: 'Find a Cash for College workshop', es: 'Busca un taller Cash for College' },
        url: 'https://cash4college.csac.ca.gov/'
      }]
    },
    resourceIds: [],
    followUpIds: ['ans-college-promise-requirements', 'ans-college-fafsa-vs-cadaa']
  },
  {
    id: 'ans-college-promise-requirements',
    topic: 'college',
    question: {
      en: 'What GPA is required for the Promise grant?',
      es: '¿Qué promedio de calificaciones se requiere?'
    },
    answer: {
      en: `The state California College Promise Grant waives enrollment fees for eligible students. Campus Promise programs can have separate rules. Ask your college which GPA, course completion and enrollment requirements apply to your program and entry year.`,
      es: `La California College Promise Grant estatal puede eximir las cuotas de inscripción. Los programas Promise de cada campus pueden tener reglas distintas. Consulte qué requisitos de promedio, cursos completados e inscripción corresponden a su programa y año de ingreso.`
    },
    context: [
      { en: 'College goal', es: 'Meta universitaria' },
      { en: 'Cost & financial aid', es: 'Costo y ayuda financiera' },
      { en: 'Full-time enrollment', es: 'Inscripción de tiempo completo' }
    ],
    nextStep: {
      title: { en: 'Check your Promise cohort eligibility before registering', es: 'Revisa tu elegibilidad antes de inscribirte' },
      detail: {
        en: 'Check the requirements for your campus program and entry year before choosing your course load.',
        es: 'Antes de elegir cuántos cursos tomar, consulta los requisitos para tu campus y año de ingreso.'
      },
      actions: [
        {
          id: 'college-promise-save',
          kind: 'save-plan',
          label: { en: 'Save College Promise to my plan', es: 'Guardar College Promise en mi plan' },
          resourceId: 'res-work-3'
        }
      ]
    },
    resourceIds: ['res-work-3'],
    followUpIds: ['ans-college-campus-help', 'ans-college-fafsa-vs-cadaa']
  }
];
