import type { ScriptedAnswer } from './types';

/**
 * Sara's nine-stage college affordability conversation.
 *
 * Every stage is one approved scripted answer. Each follow-up button on a stage
 * points at exactly one other stage here, so a click continues the same
 * conversation with its own matching reply — never a generic fallback.
 * The final stage closes the journey with three NextStep Insight actions and
 * official resource links.
 */
export const saraCollegeStageIds = {
  start: 'ans-sara-college-start',
  nearby: 'ans-sara-nearby-colleges',
  majors: 'ans-sara-majors',
  transfer: 'ans-sara-transfer',
  generalTransfer: 'ans-college-general-transfer',
  affordability: 'ans-sara-affordability',
  fafsa: 'ans-sara-fafsa-cadaa',
  familyIncome: 'ans-sara-family-income',
  firstGeneration: 'ans-sara-first-generation',
  afterGraduation: 'ans-sara-after-graduation',
  nextSteps: 'ans-sara-next-steps'
} as const;

const transferAnswer: ScriptedAnswer = {
  id: saraCollegeStageIds.transfer,
  topic: 'college',
  question: {
    en: 'If I start at a community college, can I transfer to San José State or a UC?',
    es: 'Si empiezo en un community college, ¿puedo transferirme a San José State o a una UC?'
  },
  answer: {
    en: `**Yes, that is a real pathway — transfer is not guaranteed, so planning matters.**

California community college students can apply to transfer to CSU and UC campuses. What decides most of it:

- **The courses you take.** They must match the requirements of your intended major at the destination campus.
- **Official course agreements.** ASSIST.org shows, campus by campus, which community college courses satisfy which university requirements.
- **A transfer counselor.** They build the sequence with you so you are not guessing.

Compare the total cost of each route after grants and scholarships, including housing and travel.

Want to see what the money side looks like at each step?`,
    es: `**Sí, es una ruta real — la transferencia no está garantizada, por eso importa planear.**

Los estudiantes de community colleges de California pueden solicitar transferencia a campus de CSU y UC. Lo que más lo define:

- **Las clases que toma.** Deben coincidir con los requisitos de su especialidad en el campus de destino.
- **Los acuerdos oficiales de cursos.** ASSIST.org muestra, campus por campus, qué clases del community college cumplen qué requisitos universitarios.
- **Un consejero de transferencia.** Arma la secuencia con usted para que no esté adivinando.

Compara el costo total de cada opción después de las becas y subvenciones, incluidos el alojamiento y el transporte.

¿Quiere ver cómo se ve el lado del dinero en cada paso?`
  },
  context: [
    { en: 'University transfer planning', es: 'Planificación de transferencia universitaria' }
  ],
  links: [
    {
      label: { en: 'ASSIST — official course transfer agreements', es: 'ASSIST — acuerdos oficiales de transferencia de cursos' },
      source: { en: 'ASSIST', es: 'ASSIST' },
      url: 'https://assist.org/'
    }
  ],
  nextStep: {
    title: { en: 'Check one major agreement on ASSIST', es: 'Revise un acuerdo de especialidad en ASSIST' },
    detail: {
      en: 'Choose your community college, the university you want to transfer to, and a major you are considering. Save the course agreement and review it with a transfer counselor.',
      es: 'Seleccione su colegio comunitario, la universidad a la que desea transferirse y una especialidad que le interese. Guarde el acuerdo de cursos y revíselo con un consejero de transferencia.'
    },
    actions: [
      {
        id: 'sara-transfer-assist',
        kind: 'open-link',
        label: { en: 'Open ASSIST.org', es: 'Abrir ASSIST.org' },
        url: 'https://assist.org/'
      }
    ]
  },
  followUpIds: [saraCollegeStageIds.affordability, saraCollegeStageIds.firstGeneration]
};

export const saraCollegePathwayAnswers: ScriptedAnswer[] = [
  {
    id: saraCollegeStageIds.start,
    topic: 'college',
    question: {
      en: "I want to go to college, but my family doesn't have a lot of money. Where do I start?",
      es: 'Quiero ir a la universidad, pero mi familia no tiene mucho dinero. ¿Por dónde empiezo?'
    },
    answer: {
      en: `**You have more options than you might think, and cost does not have to decide this alone.**

Two things are usually true at the same time:

- A **California community college** may be an affordable place to start, and the California College Promise Grant can waive enrollment fees for eligible students.
- **Financial aid** can also help with the cost of a four-year university, so starting nearby does not close that door.

Three questions are worth answering first: what is near you, how you would pay for it, and whether you can transfer later. You don't need to solve all of it today. Which one would you like to look at first?`,
      es: `**Tiene más opciones de las que quizá imagina, y el costo no tiene que decidirlo todo por sí solo.**

Dos cosas suelen ser ciertas a la vez:

- Un **community college de California** puede ser una opción asequible para empezar, y el California College Promise Grant puede eximir las cuotas de inscripción a estudiantes elegibles.
- La **ayuda financiera** también puede ayudar con el costo de una universidad de cuatro años, así que empezar cerca no cierra esa puerta.

Vale la pena responder tres preguntas primero: qué hay cerca de usted, cómo lo pagaría y si podría transferirse después. No necesita resolverlo todo hoy. ¿Cuál le gustaría revisar primero?`
    },
    context: [
      { en: 'Cost is the main concern', es: 'El costo es la principal preocupación' },
      { en: 'College planning', es: 'Planificación de estudios' }
    ],
    resourceIds: ['res-work-3'],
    followUpIds: [
      saraCollegeStageIds.nearby,
      saraCollegeStageIds.affordability,
      saraCollegeStageIds.transfer,
      saraCollegeStageIds.fafsa
    ]
  },
  {
    id: saraCollegeStageIds.nearby,
    topic: 'college',
    question: {
      en: "What colleges are near me that aren't super expensive?",
      es: '¿Qué universidades hay cerca que no sean muy caras?'
    },
    answer: {
      en: `**Start with your city or ZIP code.** Use California Colleges to find campuses you could commute to.

Compare travel time, books and supplies alongside tuition. If you have a program in mind, check which campuses offer it.`,
      es: `**Empiece por su ciudad o código postal.** Use California Colleges para buscar campus a los que pueda desplazarse.

Compare el tiempo de traslado, los libros y los materiales además de la matrícula. Si le interesa un programa, consulte qué campus lo ofrecen.`
    },
    context: [
      { en: 'Comparing local colleges', es: 'Comparación de colegios cercanos' }
    ],
    links: [
      {
        label: { en: 'California Colleges — compare campuses and programs', es: 'California Colleges — comparar campus y programas' },
        source: { en: 'CaliforniaColleges.edu', es: 'CaliforniaColleges.edu' },
        url: 'https://www.californiacolleges.edu/'
      }
    ],
    followUpIds: [
      saraCollegeStageIds.majors,
      saraCollegeStageIds.transfer,
      saraCollegeStageIds.affordability
    ]
  },
  {
    id: saraCollegeStageIds.majors,
    topic: 'college',
    question: {
      en: 'I like biology and maybe something in healthcare, but I am not completely sure.',
      es: 'Me gusta la biología y quizá algo de salud, pero no estoy del todo segura.'
    },
    answer: {
      en: `**That's a useful starting point, not a decision you have to make today.**

Biology keeps several pathways open, but healthcare careers are not interchangeable:

- **Nursing and allied health programs** have their own prerequisites and admission processes, and some are competitive.
- **Transfer-focused biology** follows a different course sequence, aimed at a four-year major.
- A counselor can show you which classes count for both, so an early choice does not box you in.

The **O*NET Interest Profiler** is a free career exploration tool available in English and Spanish. You answer 30 questions about work activities you might enjoy, and your results suggest careers to explore. Pick two that interest you, compare what people do in each job, and ask a counselor which college courses could help you explore both.

Would you like to see how those classes transfer?`,
      es: `**Es un buen punto de partida, no una decisión que deba tomar hoy.**

La biología mantiene varias rutas abiertas, pero las carreras de salud no son intercambiables:

- **Los programas de enfermería y ciencias de la salud** tienen sus propios requisitos previos y procesos de admisión, y algunos son competitivos.
- **La biología orientada a transferencia** sigue una secuencia de cursos distinta, pensada para una especialidad de cuatro años.
- Un consejero puede mostrarle qué clases cuentan para ambas rutas, para que una decisión temprana no la encierre.

El **Perfil de Intereses O*NET** es una herramienta gratuita en español e inglés para explorar carreras. Responda 30 preguntas sobre actividades que le gustaría hacer en el trabajo. Los resultados le sugerirán ocupaciones que puede explorar. Elija dos que le interesen, compare las tareas de cada una y pregunte en consejería qué cursos le permitirían explorar ambas opciones.

¿Le gustaría ver cómo se transfieren esas clases?`
    },
    context: [
      { en: 'Biology and healthcare interest', es: 'Interés en biología y salud' },
      { en: 'Major still undecided', es: 'Especialidad aún sin definir' }
    ],
    links: [
      {
        label: { en: 'California Colleges — explore majors and careers', es: 'California Colleges — explorar especialidades y carreras' },
        source: { en: 'CaliforniaColleges.edu', es: 'CaliforniaColleges.edu' },
        url: 'https://www.californiacolleges.edu/'
      }
    ],
    followUpIds: [
      saraCollegeStageIds.transfer,
      saraCollegeStageIds.affordability,
      saraCollegeStageIds.fafsa
    ]
  },
  transferAnswer,
  {
    ...transferAnswer,
    id: saraCollegeStageIds.generalTransfer,
    question: {
      en: 'Can I start at community college and transfer to a university?',
      es: '¿Puedo empezar en un colegio comunitario y luego transferirme a una universidad?'
    }
  },
  {
    id: saraCollegeStageIds.affordability,
    topic: 'college',
    question: {
      en: 'Is community college actually free? What about books and everything else?',
      es: '¿El community college es realmente gratis? ¿Y los libros y todo lo demás?'
    },
    answer: {
      en: `**Tuition can be waived. The rest is a real budget, so plan for it.**

- **California College Promise Grant** waives community college enrollment fees for eligible students, including some who qualify for a nonresident tuition exemption. It does not automatically cover books, supplies, or transportation.
- **College Promise programs** vary by campus and entry term. Ask which fees your program covers and whether it offers help with books.
- **Books, food, transit, and supplies** are usually paid for through financial aid, campus programs, and Promise benefits rather than tuition waivers.
- **Scholarships** from college foundations, Silicon Valley Community Foundation and Scholarship America may help eligible students with approved educational expenses; check each application.

So "free" is accurate for enrollment fees if you qualify, and the rest is what financial aid and campus support are for.

The next step is figuring out which aid application fits your situation.`,
      es: `**La matrícula puede eximirse. El resto es un presupuesto real, conviene planearlo.**

- **El California College Promise Grant** exime las cuotas de inscripción del community college para estudiantes elegibles, incluidos quienes califican para ciertas exenciones de matrícula de no residentes. No cubre automáticamente libros, útiles ni transporte.
- **Los programas College Promise** varían según el campus y el período de ingreso. Pregunte qué cuotas cubre su programa y si ofrece ayuda para libros.
- **Libros, comida, transporte y útiles** suelen pagarse con ayuda financiera, programas del campus y beneficios Promise, no con la exención de matrícula.
- **Las becas** de fundaciones universitarias, Silicon Valley Community Foundation y Scholarship America pueden ayudar con gastos autorizados. Revise cada solicitud.

Así que "gratis" es correcto para las cuotas de inscripción si cumple los requisitos, y el resto es justamente para lo que sirven la ayuda financiera y el apoyo del campus.

El siguiente paso es ver qué solicitud de ayuda corresponde a su situación.`
    },
    context: [
      { en: 'Cost is the main concern', es: 'El costo es la principal preocupación' },
      { en: 'Tuition vs. books and living costs', es: 'Matrícula frente a libros y gastos' }
    ],
    links: [
      {
        label: { en: 'California Student Aid Commission', es: 'Comisión de Ayuda Estudiantil de California' },
        source: { en: 'California Student Aid Commission', es: 'California Student Aid Commission' },
        url: 'https://www.csac.ca.gov/'
      }
    ],
    resourceIds: ['res-work-3'],
    followUpIds: [
      saraCollegeStageIds.fafsa,
      saraCollegeStageIds.nearby,
      saraCollegeStageIds.firstGeneration,
      'ans-ew-s3'
    ]
  },
  {
    id: saraCollegeStageIds.fafsa,
    topic: 'college',
    question: {
      en: "I've never applied for financial aid — do I fill out FAFSA or the Dream Act?",
      es: 'Nunca he solicitado ayuda financiera. ¿Lleno la FAFSA o la Dream Act?'
    },
    answer: {
      en: `**It depends on which aid you are eligible for. Both applications are free, and you only file one.**

- **FAFSA** is generally the route for U.S. citizens and eligible noncitizens. It is also the application that unlocks most federal and state aid.
- **CADAA (California Dream Act Application)** serves students who qualify for California aid but are not eligible for federal aid, including many undocumented students. Students from mixed-status families may also choose CADAA for state and institutional aid. Federal aid requires FAFSA.
- **You submit one, not both.** Filing the wrong one costs you time, so confirm eligibility before you start.

**Before you file:** create your account, have your (or your parents') tax and income information ready, and list every college you are considering. You can add campuses later, but the earlier you file, the more aid is still available.

If your family's income changed recently, that matters here too.`,
      es: `**Depende de para qué ayuda sea elegible. Ambas solicitudes son gratuitas y solo se presenta una.**

- **FAFSA** es generalmente la vía para ciudadanos estadounidenses y no ciudadanos elegibles. También es la solicitud que abre la mayor parte de la ayuda federal y estatal.
- **CADAA (California Dream Act Application)** es para estudiantes que califican para ayuda de California pero no para ayuda federal, incluyendo a muchos estudiantes indocumentados. Estudiantes de familias de estatus mixto también pueden elegir la CADAA para ayuda estatal e institucional. Para solicitar ayuda federal se necesita la FAFSA.
- **Se presenta una, no las dos.** Presentar la equivocada cuesta tiempo, así que confirme su elegibilidad antes de empezar.

**Antes de presentarla:** cree su cuenta, tenga a la mano la información fiscal y de ingresos suya (o de sus padres) y anote todos los colegios que está considerando. Puede agregar campus después, pero mientras antes presente, más ayuda estará disponible.

Si el ingreso de su familia cambió hace poco, eso también importa aquí.`
    },
    context: [
      { en: 'Never applied for aid before', es: 'Nunca ha solicitado ayuda' },
      { en: 'FAFSA vs. CADAA', es: 'FAFSA frente a CADAA' }
    ],
    links: [
      {
        label: { en: 'FAFSA — start the federal application', es: 'FAFSA — iniciar la solicitud federal' },
        source: { en: 'Federal Student Aid', es: 'Ayuda Estudiantil Federal' },
        url: 'https://studentaid.gov/h/apply-for-aid/fafsa'
      },
      {
        label: { en: 'CADAA — California Dream Act Application', es: 'CADAA — Solicitud del California Dream Act' },
        source: { en: 'California Student Aid Commission', es: 'California Student Aid Commission' },
        url: 'https://dream.csac.ca.gov/'
      }
    ],
    nextStep: {
      title: { en: 'Confirm which application is yours', es: 'Confirme cuál solicitud le corresponde' },
      detail: {
        en: 'Read the eligibility page for the application you think applies, and if it is still unclear, ask the college financial aid office before you create an account. Submitting the wrong one delays your aid.',
        es: 'Lea la página de elegibilidad de la solicitud que cree que le corresponde y, si sigue sin estar claro, pregunte a la oficina de ayuda financiera del colegio antes de crear la cuenta. Presentar la equivocada retrasa su ayuda.'
      },
      actions: [
        {
          id: 'sara-fafsa-csac',
          kind: 'open-link',
          label: { en: 'Open California Student Aid Commission', es: 'Abrir la Comisión de Ayuda Estudiantil' },
          url: 'https://www.csac.ca.gov/'
        }
      ]
    },
    followUpIds: [saraCollegeStageIds.familyIncome, saraCollegeStageIds.firstGeneration]
  },
  {
    id: saraCollegeStageIds.familyIncome,
    topic: 'college',
    question: {
      en: 'My dad lost his job recently. Does that change anything?',
      es: 'Mi papá perdió su trabajo hace poco. ¿Eso cambia algo?'
    },
    suggestedQuestion: {"en": "How can a change in household income affect financial aid?", "es": "¿Cómo puede afectar un cambio en los ingresos del hogar a la ayuda financiera?"},
    answer: {
      en: `**It might, and there is an official process for it.**

- **File the application as instructed first.** Aid applications use earlier tax information, so a recent job loss often does not show up in the numbers they review.
- **Then ask the college financial aid office about a special-circumstances or income-change review.** This is a normal request, not a complaint — offices handle it every year.
- **Expect to document it.** They may ask for a termination letter, recent pay stubs, or a signed statement. An adjustment is possible but not guaranteed.

Do this at every college you are considering, because each office decides for its own aid package.

You do not have to do this alone — there is free help with these forms.`,
      es: `**Puede cambiar, y existe un proceso oficial para eso.**

- **Primero presente la solicitud como se indica.** Las solicitudes usan información fiscal anterior, así que una pérdida reciente de empleo muchas veces no aparece en los números que revisan.
- **Después pregunte a la oficina de ayuda financiera del colegio por una revisión de circunstancias especiales o de cambio de ingreso.** Es una solicitud normal, no un reclamo — las oficinas la manejan cada año.
- **Cuente con documentarlo.** Pueden pedir una carta de despido, talones de pago recientes o una declaración firmada. Un ajuste es posible, pero no está garantizado.

Hágalo en cada colegio que esté considerando, porque cada oficina decide para su propio paquete de ayuda.

No tiene que hacerlo sola — existe ayuda gratuita para estos formularios.`
    },
    context: [
      { en: "Change in household income", es: 'Cambio en los ingresos del hogar' },
      { en: 'Income-change review', es: 'Revisión por cambio de ingreso' }
    ],
    links: [
      {
        label: { en: 'Federal Student Aid — ask about a special-circumstances review', es: 'Ayuda Estudiantil Federal — preguntar por una revisión especial' },
        source: { en: 'Federal Student Aid', es: 'Ayuda Estudiantil Federal' },
        url: 'https://studentaid.gov/'
      },
      {
        label: { en: 'California Student Aid Commission', es: 'Comisión de Ayuda Estudiantil de California' },
        source: { en: 'California Student Aid Commission', es: 'California Student Aid Commission' },
        url: 'https://www.csac.ca.gov/'
      }
    ],
    nextStep: {
      title: { en: 'Ask one aid office about your income drop', es: 'Pregunte a una oficina de ayuda por la caída de ingreso' },
      detail: {
        en: 'Call or visit the financial aid office at the college closest to you, say your family income dropped recently, and ask what documentation they need for a review. Write down the answer and the name of who helped you.',
        es: 'Llame o visite la oficina de ayuda financiera del colegio más cercano, diga que el ingreso familiar bajó hace poco y pregunte qué documentación piden para una revisión. Anote la respuesta y el nombre de quien le atendió.'
      },
      actions: [
        {
          id: 'sara-income-help',
          kind: 'open-link',
          label: { en: 'Find free application help', es: 'Buscar ayuda gratuita con la solicitud' },
          url: 'https://www.10000degrees.org/'
        }
      ]
    },
    followUpIds: [saraCollegeStageIds.firstGeneration, saraCollegeStageIds.nextSteps]
  },
  {
    id: saraCollegeStageIds.firstGeneration,
    topic: 'college',
    question: {
      en: "My parents never went to college, so I feel like I'm figuring this out by myself. Is there someone who can actually help me?",
      es: 'Mis papás nunca fueron a la universidad, así que siento que estoy averiguándolo todo sola. ¿Hay alguien que de verdad me ayude?'
    },
    suggestedQuestion: {"en": "Who helps first-generation students plan for college?", "es": "¿Quién ayuda a los estudiantes de primera generación a planear sus estudios?"},
    answer: {
      en: `**Yes. You can get free help, even if no one in your family has applied to college before.**

- **For college applications**, start with your high school counselor or the college admissions office. Ask about your next step, upcoming deadlines, or whether you qualify for an application fee waiver.
- **For financial aid**, ask the college’s financial aid office which form to complete and which documents you need. Free Cash for College workshops can also help with the FAFSA or California Dream Act Application. Check the workshop listing for its date, format, and language.
- **For ongoing support**, ask student services whether your campus offers a first-generation program, peer mentoring, or transfer advising. At a California community college, you can also ask whether you qualify for counseling and other support through Extended Opportunity Programs and Services (EOPS).

You can start with one sentence: “I’m the first in my family to apply to college. Could you help me figure out what to do first?”`,
      es: `**Sí. Puede recibir ayuda gratuita aunque nadie en su familia haya solicitado ingreso a la universidad.**

- **Para solicitar admisión**, hable con su consejero de preparatoria o con la oficina de admisiones del colegio. Pregunte cuál es el siguiente paso, qué plazos se acercan o si puede solicitar una exención de la cuota de solicitud.
- **Para solicitar ayuda financiera**, pregunte en la oficina de ayuda financiera del colegio qué formulario debe completar y qué documentos necesita. Los talleres gratuitos de Cash for College también ofrecen ayuda con la FAFSA o la Solicitud del California Dream Act. Consulte la fecha, la modalidad y el idioma de cada taller.
- **Para recibir apoyo durante sus estudios**, pregunte en servicios estudiantiles si el campus ofrece un programa para estudiantes de primera generación, mentoría entre estudiantes u orientación para transferirse. En un colegio comunitario de California, también puede preguntar si reúne los requisitos para recibir orientación y otros apoyos a través de EOPS.

Puede empezar con una pregunta: «Nadie en mi familia ha solicitado ingreso a la universidad antes. ¿Me puede ayudar a decidir por dónde empezar?»`
    },
    context: [
      { en: 'First-generation student', es: 'Estudiante de primera generación' },
      { en: 'Wants a person to ask', es: 'Quiere alguien a quién preguntar' }
    ],
    links: [
      {
        label: { en: '10,000 Degrees — free college access advising', es: '10,000 Degrees — asesoría gratuita para la universidad' },
        source: { en: '10,000 Degrees', es: '10,000 Degrees' },
        url: 'https://www.10000degrees.org/'
      },
      {
        label: { en: 'California Community Colleges — student support programs', es: 'California Community Colleges — programas de apoyo estudiantil' },
        source: { en: 'California Community Colleges', es: 'California Community Colleges' },
        url: 'https://www.cccco.edu/'
      },
      {
        label: { en: 'California community college EOPS', es: 'EOPS en colegios comunitarios de California' },
        source: { en: 'California Community Colleges', es: 'California Community Colleges' },
        url: 'https://www.cccco.edu/about-us/chancellors-office/divisions/educational-services-and-support/student-service/what-we-do/extended-opportunity-programs-and-services/'
      },
      {
        label: { en: 'CSU EOP student support', es: 'Programa EOP de CSU' },
        source: { en: 'California State University', es: 'California State University' },
        url: 'https://www.calstate.edu/attend/student-services/eop'
      },
      {
        label: { en: 'UC EOP student support', es: 'Programa EOP de UC' },
        source: { en: 'University of California', es: 'University of California' },
        url: 'https://admission.universityofcalifornia.edu/campuses-majors/campus-programs-and-support-services/educational-opportunity-program-eop.html'
      }
    ],
    resourceIds: ['res-work-3'],
    followUpIds: [saraCollegeStageIds.nextSteps, saraCollegeStageIds.afterGraduation, 'ans-ew-s1', 'ans-ew-s3']
  },
  // TODO: Spanish review — this new stage was translated for the sourced summer-transition options.
  {
    id: saraCollegeStageIds.afterGraduation,
    topic: 'college',
    question: {
      en: 'What should I do after graduating high school?',
      es: '¿Qué debo hacer después de graduarme de la preparatoria?'
    },
    answer: {
      en: `If you plan to start college after graduation, check your student portal for financial aid messages and your new-student checklist. Ask admissions whether you need a final high school transcript and when it is due. A college counselor can help you plan for orientation, placement, and registration. For help with the FAFSA or California Dream Act Application, look for a free Cash for College workshop.`,
      es: `Si piensa empezar el colegio después de graduarse, revise los mensajes de ayuda financiera y la lista de pasos para estudiantes nuevos en su portal estudiantil. Pregunte en admisiones si debe enviar su expediente final de preparatoria y en qué fecha. En consejería pueden orientarle sobre la orientación inicial, la asignación de nivel y la inscripción. Si necesita ayuda con la FAFSA o la Solicitud del California Dream Act, busque un taller gratuito de Cash for College.`
    },
    context: [
      { en: 'Finishing high school', es: 'Terminando la preparatoria' },
      { en: 'Planning for the first college term', es: 'Preparándose para el primer semestre' }
    ],
    links: [
      {
        label: { en: 'Federal Student Aid — preparing for your first term', es: 'Ayuda Federal para Estudiantes — preparación para el primer semestre' },
        source: { en: 'Federal Student Aid', es: 'Ayuda Federal para Estudiantes' },
        url: 'https://studentaid.gov/articles/summer-melt-tips-incoming-freshmen/'
      },
      {
        label: { en: 'Find a free Cash for College workshop', es: 'Buscar un taller gratuito de Cash for College' },
        source: { en: 'California Student Aid Commission', es: 'Comisión de Ayuda Estudiantil de California' },
        url: 'https://cash4college.csac.ca.gov/'
      }
    ],
    followUpIds: []
  },
  {
    id: saraCollegeStageIds.nextSteps,
    topic: 'college',
    question: {
      en: 'What are the first three things I should do?',
      es: '¿Cuáles son las primeras tres cosas que debo hacer?'
    },
    answer: {
      en: `**Three steps to start planning for college**

1. Compare two colleges that offer a program you want to explore. If you are undecided, compare their course options, costs and travel times.
2. Check the financial aid page at each college for application requirements and deadlines.
3. Ask a counselor which classes to take first and which choices you can make later.`,
      es: `**Tres pasos para planear sus estudios**

1. Compare dos colegios que ofrezcan un programa que le interese. Si todavía no sabe qué estudiar, compare los cursos, los costos y el tiempo de traslado.
2. Consulte los requisitos y plazos de ayuda financiera de cada colegio.
3. Pregunte en consejería qué clases conviene tomar primero y qué decisiones puede tomar más adelante.`
    },
    context: [
      { en: 'Planning for college', es: 'Planificación de estudios' }
    ],
    links: [
      {
        label: { en: 'California Colleges — compare programs', es: 'California Colleges — comparar programas' },
        source: { en: 'California Colleges', es: 'California Colleges' },
        url: 'https://www.californiacolleges.edu/'
      },
      {
        label: { en: 'ASSIST — transfer course agreements', es: 'ASSIST — acuerdos de transferencia de cursos' },
        source: { en: 'ASSIST', es: 'ASSIST' },
        url: 'https://assist.org/'
      },
      {
        label: { en: 'California Student Aid Commission — FAFSA and CADAA guidance', es: 'Comisión de Ayuda Estudiantil — guía de FAFSA y CADAA' },
        source: { en: 'California Student Aid Commission', es: 'California Student Aid Commission' },
        url: 'https://www.csac.ca.gov/'
      }
    ],
    resourceIds: ['res-work-3'],
    nextSteps: [
      {
        title: { en: 'Compare two nearby colleges', es: 'Comparar dos colegios cercanos' },
        detail: {
          en: 'Compare programs, admission requirements and the cost of getting to each campus.',
          es: 'Compare los programas, los requisitos de admisión y el costo del transporte a cada campus.'
        },
        actions: [
          {
            id: 'sara-plan-compare',
            kind: 'open-link',
            label: { en: 'Compare college programs', es: 'Comparar programas de estudio' },
            url: 'https://www.californiacolleges.edu/'
          },
          {
            id: 'sara-plan-save-promise',
            kind: 'save-plan',
            label: { en: 'Save College Promise to my plan', es: 'Guardar College Promise en mi plan' },
            resourceId: 'res-work-3'
          }
        ]
      },
      {
        title: { en: 'File the right aid application', es: 'Presentar la solicitud de ayuda correcta' },
        detail: {
          en: 'Check which aid application fits your circumstances and ask the financial aid office what documents you need.',
          es: 'Confirme qué solicitud de ayuda corresponde a su situación y qué documentos necesita.'
        },
        actions: [
          {
            id: 'sara-plan-aid',
            kind: 'open-link',
            label: { en: 'Open aid application guidance', es: 'Abrir la guía de solicitud de ayuda' },
            url: 'https://www.csac.ca.gov/'
          }
        ]
      },
      {
        title: { en: 'Book one counselor conversation', es: 'Agendar una cita con un consejero' },
        detail: {
          en: 'Bring a list of programs you are considering and any questions about courses, costs or transfer.',
          es: 'Lleve una lista de programas que le interesen y sus preguntas sobre cursos, costos o transferencia.'
        },
        actions: [
          {
            id: 'sara-plan-transfer',
            kind: 'open-link',
            label: { en: 'Check transfer agreements', es: 'Revisar acuerdos de transferencia' },
            url: 'https://assist.org/'
          },
          {
            id: 'sara-plan-advising',
            kind: 'open-link',
            label: { en: 'Find free advising help', es: 'Buscar asesoría gratuita' },
            url: 'https://www.10000degrees.org/'
          }
        ]
      }
    ],
    followUpIds: [saraCollegeStageIds.afterGraduation]
  }
];

/**
 * Free-text questions about college money and pathways enter Sara's conversation
 * at the stage that actually answers them. Anything unmatched stays on the
 * general college entry answer, so other personas keep their own replies.
 */
export const routeSaraCollegeQuestion = (lower: string): string | undefined => {
  const has = (...words: string[]) => words.some((word) => lower.includes(word));

  if (has('where do i start', 'where should i start', 'where to start', 'por donde empiezo', 'por dónde empiezo')) {
    return saraCollegeStageIds.start;
  }
  if (has('sjsu', 'san jose state', 'san josé state')) return saraCollegeStageIds.transfer;
  if (has('transfer', 'csu', 'assist.org') || /\buc\b/.test(lower)) {
    return saraCollegeStageIds.generalTransfer;
  }
  if (has('fafsa', 'cadaa', 'dream act', 'dreamer', 'undocumented', 'indocumentad')) {
    return saraCollegeStageIds.fafsa;
  }
  if (has('lost his job', 'lost her job', 'lost my job', 'lost a job', 'laid off', 'layoff', 'income changed', 'income dropped', 'job loss', 'despid', 'perdió su trabajo', 'cambio de ingreso')) {
    return saraCollegeStageIds.familyIncome;
  }
  if (has('first generation', 'first-generation', 'first gen', 'first in my family', 'parents never', 'primera generación', 'primer generación', 'nadie en mi familia')) {
    return saraCollegeStageIds.firstGeneration;
  }
  if (has('college near', 'colleges near', 'nearby college', 'community college near', 'ohlone', 'chabot', 'mission college', 'fremont')) {
    return saraCollegeStageIds.nearby;
  }
  if (has('biolog', 'nursing', 'healthcare', 'enfermer', 'ciencias de la salud')) {
    return saraCollegeStageIds.majors;
  }
  if (has('major', 'especialidad', 'carrera')) return 'ans-ew-support-classes';
  if (has('afford', 'tuition', 'pay for college', 'cost of college', 'expensive', 'free', 'money', 'matrícula', 'colegiatura', 'pagar', 'gratis', 'dinero')) {
    return saraCollegeStageIds.affordability;
  }
  return undefined;
};
