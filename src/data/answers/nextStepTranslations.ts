export interface OptionTranslation {
  label: string;
  why: string;
  prepare?: string;
}

interface NodeTranslation {
  keepInMind: string[];
  options: OptionTranslation[];
}

type PersonaTranslations = Record<string, NodeTranslation>;

export const nextStepTranslations: Record<'sofia' | 'daniel', PersonaTranslations> = {
  sofia: {
    // TODO: Spanish review — Sofia, node a.
    a: {
      keepInMind: [
        'La solicitud de ayuda financiera va primero: los programas estatales, incluida la exención de cuotas, dependen de la FAFSA o CADAA. Los community colleges recomiendan solicitar ayuda antes de inscribirse.',
        'California ahora espera que cada estudiante de último año de preparatoria complete la FAFSA o CADAA, a menos que la familia opte por no hacerlo. Pregunte en la oficina de consejería de su escuela cómo completar este paso.',
        'Consulte la lista de ayuda financiera de cada colegio para confirmar el código y las fechas límite del año en que piensa inscribirse.'
      ],
      options: [
        { label: 'Presentar la FAFSA o la Solicitud del California Dream Act', why: 'Elija la solicitud de ayuda que corresponda a su situación. Los plazos federales, estatales y del colegio pueden ser distintos. Consulte las fechas del año académico en que piensa estudiar.', prepare: 'Elija el año académico en que piensa estudiar. Consulte qué año fiscal y qué documentos pide su solicitud.' },
        { label: 'Preguntar en su preparatoria sobre el requisito de completar la FAFSA/CADAA', why: 'Con el requisito All In, las preparatorias deben confirmar que cada estudiante de último año completó una solicitud de ayuda o decidió no presentarla. Su consejero o centro de carreras puede ayudarle.' },
        { label: "Revise los pasos de admisión de su colegio", why: "Elija un colegio comunitario y consulte los pasos de admisión para el período en que quiere ingresar. Pregunte en la oficina de ayuda financiera cómo solicitar ayuda y cuándo vencen las cuotas." }
      ]
    },
    // TODO: Spanish review — Sofia, node b.
    b: {
      keepInMind: [
        "En una encuesta de EE. UU. a personas adultas que habían estudiado después de la preparatoria, el 36% dijo que elegiría otro campo de estudio si pudiera empezar de nuevo (Gallup y Strada Education Network, 2017).",
        'Sus resultados de O*NET son un punto de partida. Puede explorar varias ocupaciones antes de elegir qué estudiar.',
        'Los programas de salud suelen tener costos extra, como uniformes, exámenes y materiales. Pregunte por clases con materiales de costo cero.'
      ],
      options: [
        { label: 'Hacer gratis el Perfil de Intereses O*NET', why: 'Indique cuánto le gustaría realizar cada actividad. En sus resultados, abra dos ocupaciones y compare las tareas cotidianas y la preparación que requiere cada una.' },
        { label: 'Pregunte en consejería qué cursos le permiten explorar ambas opciones', why: 'Lleve a consejería dos carreras que le interesen. Pregunte qué cursos introductorios tienen en común y en qué se diferencian sus requisitos previos.' }
      ]
    },
    // TODO: Spanish review — Sofia, node c.
    c: {
      keepInMind: [
        '“Gratis” significa que se exime la cuota de inscripción de $46 por unidad si califica. Los libros, la comida, la renta y el transporte son gastos aparte y requieren una solicitud FAFSA/CADAA.',
        'El costo de los libros y materiales varía según el curso. Revise la lista de cada clase y busque secciones marcadas Zero Textbook Cost (libros de texto sin costo).',
        "En otoño de 2024, 136,868 estudiantes de colegios comunitarios de California utilizaron los servicios de un centro de necesidades básicas (California Community Colleges Chancellor’s Office, 2024–25 Basic Needs Centers Report).",
        "Entre los estudiantes inscritos que respondieron a la encuesta, el 46% mencionó la cercanía a casa y el 39% mencionó el costo al elegir dónde estudiar. Podían seleccionar hasta tres motivos (Gallup y Lumina Foundation, 2026, gráfico 8)."
      ],
      options: [
        { label: 'Revisar si califica para California College Promise Grant (exención de cuotas)', why: 'La California College Promise Grant puede eximir las cuotas de inscripción a estudiantes que cumplan los requisitos. Consulte en su colegio cómo solicitarla para el año en que piensa estudiar.' },
        { label: "Busque becas en los colegios que le interesan", why: "Consulte en cada colegio los requisitos, los documentos y el período de solicitud de becas para su año de ingreso." },
        { label: 'Comparar los programas Promise del condado de Santa Clara si prefiere estudiar en San José', why: 'San José Promise 60 (SJCC) cubre matrícula, cuotas, libros y un pase VTA. First 2 Free (EVC) cubre solo la matrícula. Ambos requieren que sea estudiante nuevo de tiempo completo y mantenga un promedio de 2.0.' },
        { label: "Pregunte por el apoyo para necesidades básicas", why: "Pregunte en el centro de necesidades básicas del campus por alimentos, transporte y ayuda de emergencia. Los servicios y requisitos varían según el colegio." }
      ]
    },
    // TODO: Spanish review — Sofia, node f.
    f: {
      keepInMind: [
        'Un Associate Degree for Transfer puede dar prioridad de admisión al sistema CSU, no específicamente a SJSU. SJSU tiene admisión competitiva en todas las especialidades y clasifica a quienes se transfieren por promedio.',
        'SJSU suma 0.25 al promedio de transferencias “locales” que completan la mayoría de sus unidades en un colegio del condado de Santa Clara o Santa Cruz. Consulte qué colegios se consideran locales al planear dónde completar sus unidades transferibles.',
        'Si le interesa la Garantía de Admisión por Transferencia de la UC (TAG), consulte qué campus y especialidades participan. El TAG y la solicitud regular de la UC tienen plazos distintos.',
        'Cal Grant Transfer Entitlement requiere un promedio de 2.4 en el community college y tener menos de 28 años.'
      ],
      options: [
        { label: 'Elegir pronto una especialidad Associate Degree for Transfer (AA-T/AS-T)', why: 'Con 60 unidades y promedio de 2.0, un ADT puede dar consideración prioritaria en el sistema CSU, entrada como estudiante de tercer año y una ruta para terminar una licenciatura en 60 unidades más. SJSU da consideración prioritaria a quienes tienen ADT en una especialidad similar.' },
        { label: 'Firmar un acuerdo CSU Transfer Success Pathway para elegir un campus y especialidad', why: 'A diferencia del ADT, TSP puede garantizar un lugar en un campus y especialidad específicos de CSU si cumple el acuerdo en tres años. Está disponible para estudiantes nuevos de community college.' },
        { label: 'Si su meta es SJSU, planear las unidades en un colegio del condado de Santa Clara', why: 'Las reglas de admisión competitiva de SJSU suman 0.25 al promedio si completa la mayoría de las unidades transferibles en Santa Clara o Santa Cruz County (De Anza, Mission, SJCC, EVC, Foothill, West Valley, Gavilan o Cabrillo).' },
        { label: 'Presentar UC Transfer Admission Guarantee si su meta es una UC', why: 'Seis campus UC garantizan admisión a estudiantes de community college que cumplen los requisitos de promedio y cursos. Necesita 30 unidades transferibles a UC al presentar la solicitud y 60 para la primavera antes de transferirse.' }
      ]
    },
    // TODO: Spanish review — Sofia, node d.
    d: {
      keepInMind: [
        "Elija una solicitud de ayuda financiera para el año académico. Los ciudadanos estadounidenses y las personas no ciudadanas que reúnen los requisitos, incluidas las personas con residencia permanente o visa T, pueden usar la FAFSA para solicitar ayuda federal. La Solicitud del California Dream Act (CADAA) permite solicitar ayuda estatal y del colegio a estudiantes indocumentados con o sin DACA y a estudiantes con visa U o estatus de protección temporal que cumplan los requisitos.",
        "Si tiene ciudadanía estadounidense o residencia permanente y su padre, madre o cónyuge es indocumentado, puede presentar la FAFSA. También puede elegir la CADAA para solicitar ayuda de California y del colegio. Para solicitar ayuda federal, como la Beca Pell, presente la FAFSA. La oficina de ayuda financiera de su colegio puede orientarle.",
        "Si presenta su promedio de preparatoria, el mínimo habitual es de 3.0 para la Cal Grant A y de 2.0 para la Cal Grant B. Las becas para estudiantes de transferencia tienen otros requisitos. Consulte la fecha límite de la Comisión de Ayuda Estudiantil de California para el año en que piensa estudiar y confirme que su escuela haya enviado su promedio.",
        "La California College Promise Grant exime del pago de las cuotas de inscripción a estudiantes de colegios comunitarios que reúnen los requisitos. Para conservarla, por lo general se necesita un promedio acumulado de al menos 2.0 y completar más de la mitad de las unidades que se intentan cursar. Su colegio también puede ofrecer un programa Promise local. Algunos atienden a quienes ingresan por primera vez y estudian a tiempo completo. Pregunte por los beneficios y requisitos de su colegio."
      ],
      options: [
        { label: 'Decidir entre FAFSA y CADAA con la lista de elegibilidad de CSAC', why: 'Antes de solicitar ayuda, revise quién puede usar cada formulario y qué tipos de ayuda cubre.' },
        { label: 'Asistir a un taller gratis de Cash for College para recibir ayuda en persona', why: 'El personal capacitado ayuda a las familias a completar la FAFSA o CADAA paso a paso. Esta ayuda práctica puede aumentar la cantidad de solicitudes completadas y las inscripciones.', prepare: 'Elija el año académico en que piensa estudiar. Consulte qué año fiscal y qué documentos pide su solicitud.' },
        { label: 'Confirmar que enviaron su promedio para Cal Grant', why: 'Las preparatorias y colegios suelen enviar los promedios electrónicamente, pero si falta puede perder Cal Grant. Verifique su cuenta WebGrants 4 Students.' },
        { label: "Pregunte si su colegio ofrece EOPS", why: "Consulte en la oficina de EOPS los requisitos, la consejería, el apoyo para libros y cómo solicitarlo para su período de ingreso." }
      ]
    },
    // TODO: Spanish review — Sofia, node e.
    e: {
      keepInMind: [
        'La pérdida de empleo cuenta como una “circunstancia financiera especial”. El ajuste se solicita en la oficina de ayuda financiera del colegio, no en el formulario FAFSA.',
        'La decisión de criterio profesional de la escuela es final y no se puede apelar ante el Departamento de Educación.',
        'La pérdida de empleo también puede hacer que el hogar califique para CalFresh o CalWORKs. CalWORKs, SSI/SSP o General Assistance pueden dar acceso automático a la exención de cuotas por el Método A.'
      ],
      options: [
        { label: 'Presentar la FAFSA/CADAA con la información disponible y luego pedir una revisión por circunstancias especiales', why: 'Declare los datos fiscales que pide la solicitud. Si ya no reflejan los ingresos de su hogar, pregunte en la oficina de ayuda financiera cómo solicitar una revisión.', prepare: 'Aviso de despido o carta de beneficios de EDD, talones de pago recientes y una explicación breve por escrito' },
        { label: 'Obtenga ayuda con la solicitud en GetCalFresh', why: 'Si los ingresos de su hogar han cambiado, puede solicitar CalFresh. El condado revisa la información de su hogar para determinar si cumple los requisitos y qué cantidad podría recibir.' },
        { label: 'Volver a revisar si califica para la exención de cuotas por el Método A', why: 'Si su hogar recibe asistencia pública, pregunte en la oficina de ayuda financiera qué documentos acepta para la exención estatal de cuotas.' }
      ]
    },
    // TODO: Spanish review — Sofia, node g.
    g: {
      keepInMind: [
        "Si tiene preguntas sobre la solicitud de ingreso, consulte a admisiones. Si necesita ayuda con formularios o documentos de ayuda financiera, consulte a la oficina de ayuda financiera.",
        "EOPS en los colegios comunitarios y EOP en las universidades tienen sus propios requisitos. Pregunte en el campus cómo solicitar ingreso al programa.",
        "10,000 Degrees ofrece orientación universitaria gratuita en las comunidades participantes. Pregunte si presta servicios en su escuela."
      ],
      options: [
        { label: 'Buscar un taller gratuito de Cash for College', why: 'Busque un taller de ayuda con la FAFSA o la Solicitud del California Dream Act. Consulte la fecha, la modalidad y los idiomas disponibles.' },
        { label: "Explore los apoyos para estudiantes de primer año", why: "Pregunte en servicios estudiantiles qué programas de primer año ofrecen orientación, ayuda con libros u otros apoyos y si requieren otra solicitud." },
        { label: 'Llamar a la línea de ayuda de CSAC para preguntas sobre ayuda financiera', why: 'El personal estatal responde preguntas directamente sobre FAFSA, CADAA y Cal Grant.' },
        { label: "Pregunte por los apoyos para estudiantes indocumentados", why: "Pregunte en servicios estudiantiles cómo contactar a un centro Dreamer o a un asesor que conozca las opciones de ayuda en California." }
      ]
    },
    // TODO: Spanish review — Sofia, node h.
    h: {
      keepInMind: [
        "Use las fechas límite de su portal estudiantil. Programe un recordatorio para cada trámite y confirme que el colegio recibió lo que envió.",
        "Si le preocupa la cuota de inscripción de un colegio comunitario de California, pregunte por la California College Promise Grant. Hay una solicitud específica para pedir la exención de cuotas.",
        "Cada beca Promise local tiene sus propias reglas. Pregunte si su programa exige una solicitud de ayuda financiera o un número mínimo de unidades."
      ],
      options: [
        { label: "Revise si hay mensajes de ayuda financiera", why: "Revise el portal estudiantil para saber qué documentos faltan, cómo entregarlos de forma segura y cuál es su plazo." },
        { label: "Revise los requisitos de orientación y consejería", why: "Consulte la lista de pasos para estudiantes nuevos y programe la orientación, la consejería o la evaluación que se le pida antes de inscribirse." },
        { label: "Averigüe si su colegio pide un expediente final", why: "Consulte en su portal de admisiones qué expedientes se requieren, cómo enviarlos y el plazo de su período de ingreso." },
        { label: 'Planear el costo de libros y buscar cursos de materiales de costo cero', why: 'El costo de los libros y materiales varía según el curso. Revise la lista de cada clase y busque secciones marcadas Zero Textbook Cost (libros de texto sin costo).' }
      ]
    },
    // TODO: Spanish review — Sofia, node x.
    x: {
      keepInMind: [
        'Cada community college de California financia un Centro de Necesidades Básicas para ayudar con comida, vivienda, transporte, tecnología y cuidado infantil.',
        'Pregunte en el Centro de Necesidades Básicas de su campus sobre CalFresh y dónde conseguir alimentos mientras solicita los beneficios.'
      ],
      options: [
        { label: "Contacte a un centro de necesidades básicas", why: "Pregunte qué servicios están disponibles, cómo pedir una cita y qué debe llevar." },
        { label: 'Solicite CalFresh en BenefitsCal', why: 'Si los ingresos de su hogar han cambiado, puede solicitar CalFresh. El condado revisa la información de su hogar para determinar si cumple los requisitos y qué cantidad podría recibir.' }
      ]
    }
  },
  daniel: {
    // TODO: Spanish review — Daniel, node a.
    a: {
      keepInMind: [
        'Pregunte primero por la ciudad: NOVAworks (Sunnyvale) y work2future (San José) son los dos Centros de Empleo de Estados Unidos en Santa Clara County y atienden zonas distintas.',
        'Informe pronto que le interesan California Training Benefits; el plazo de 16 semanas empieza con su primer pago de beneficios.',
        'EDD no paga matrícula, cuotas, libros ni transporte. El financiamiento puede venir de centros de empleo, ayuda financiera o programas del empleador.'
      ],
      options: [
        { label: 'Asistir a una orientación de work2future (San José / Gilroy)', why: 'Es el primer paso requerido para capacitación financiada por WIOA. Una carta de despido o documentos de desempleo pueden servir como comprobante. Hay más de 150 programas de certificados con proveedores de capacitación.', prepare: 'Carta de despido o documentos de EDD, identificación, autorización de trabajo y currículum' },
        { label: 'Registrarse en NOVAworks (Sunnyvale) si vive en el norte del condado', why: 'Ofrece evaluación, orientación laboral, un plan de capacitación y un número limitado de becas estatales para proveedores aprobados. También ayuda a solicitar CTB.' }
      ]
    },
    // TODO: Spanish review — Daniel, node b.
    b: {
      keepInMind: [
        'Con la aprobación de CTB puede seguir recibiendo beneficios durante una capacitación aprobada y no tiene que buscar ni aceptar trabajo.',
        'Debe avisar a EDD que le interesa CTB antes de su semana 16 de pagos para que consideren una extensión de capacitación.',
        'La capacitación organizada por usted debe ser de tiempo completo (unas 20 horas por semana o 12 unidades), con un proveedor acreditado o aprobado, en un campo con demanda y terminarse en 24 meses. Puede ser en línea.'
      ],
      options: [
        { label: 'Avisar ahora a EDD que le interesa CTB', why: 'Así empieza el proceso para considerar una extensión de capacitación. Puede hacerlo en UI Online bajo School or Training → California Training Benefits, por teléfono o en un AJCC.', prepare: 'Ocupación de capacitación o meta profesional; proveedor previsto y fechas' },
        { label: 'Informar la fecha de inicio de capacitación durante la semana que comienza', why: 'EDD enviará por correo la solicitud CTB (DE 3100T), que debe devolverse dentro de 10 días de la fecha de envío, o programará una entrevista telefónica. La aprobación llega como Notice of Determination (DE 1080).', prepare: 'Fechas y horario de asistencia, descansos, ocupación de capacitación e información de la escuela' },
        { label: 'Leer la hoja de consejos CTB (DE 2332) antes de elegir un programa', why: 'Resume en cuatro pasos cómo calificar, qué capacitación puede aprobarse y qué debe tener listo para la entrevista.' }
      ]
    },
    // TODO: Spanish review — Daniel, node c.
    c: {
      keepInMind: [
        'Si asiste a capacitación WIOA por medio de un centro de empleo, el centro informa su asistencia a EDD y el programa suele estar aprobado de antemano para CTB.',
        "Pregunte en la oficina de ayuda financiera qué opciones corresponden al certificado y los cursos que piensa tomar.",
        "Entre quienes habían interrumpido sus estudios, el 47% consideró que la flexibilidad de los cursos era muy importante para volver a estudiar. Otro factor igual de importante para el 47% fue poder terminar pronto (Gallup y Lumina Foundation, 2026, gráfico 7)."
      ],
      options: [
        { label: 'Preguntar en el centro de empleo por una beca WIOA para capacitación', why: 'Cubre la matrícula de programas en la lista estatal de proveedores aprobados. Después de la orientación, puede comprobar su situación con una carta de despido o documentos de desempleo.' },
        { label: 'Usar cursos gratuitos de certificados en línea de NOVAworks', why: 'NOVAworks ofrece acceso a IBM SkillsBuild y LinkedIn Learning para personas que buscan empleo. Puede estudiar tecnología mientras organiza un programa financiado.' },
        { label: "Consulte las opciones de ayuda para un certificado", why: "Pregunte al colegio si el programa específico permite recibir ayuda. Las cuotas y las opciones de financiamiento pueden variar entre programas con y sin créditos." }
      ]
    },
    // TODO: Spanish review — Daniel, node d.
    d: {
      keepInMind: [
        'Hay clases nocturnas y en línea, pero estudiar medio tiempo por cuenta propia quizá no califique para CTB, que requiere unas 20 horas semanales o 12 unidades. Los programas aprobados por centros de empleo tienen sus propias reglas de horario.',
        'La capacitación en línea puede aprobarse para CTB si cumple los requisitos de su tipo de programa.',
        "Entre las personas encuestadas en California interesadas en estudiar, el 51% señaló los horarios de clase y el 43% señaló las responsabilidades laborales como obstáculos muy importantes para iniciar o continuar sus estudios (Gallup y College Futures Foundation, 2026, pp. 11–12)."
      ],
      options: [
        { label: 'Preguntar al asesor de AJCC qué programas nocturnos o en línea están aprobados para CTB', why: 'Los asesores saben qué proveedores de ETPL tienen clases nocturnas y cumplen la definición de tiempo completo de EDD.' },
        { label: 'Si no tiene aprobación CTB, seguir certificando que está disponible para trabajar', why: 'Puede estudiar mientras recibe beneficios, pero debe seguir disponible para trabajar, buscar empleo activamente y aceptar trabajo cada semana.' }
      ]
    },
    // TODO: Spanish review — Daniel, node e.
    e: {
      keepInMind: [
        'Si necesita ayuda para preparar una entrevista, pregunte en su America’s Job Center local si puede practicar con un asesor laboral.',
        "Pregunte en el centro de empleo cómo planificar la capacitación y cuándo contactar al EDD sobre los Beneficios de Capacitación de California."
      ],
      options: [
        { label: 'Reservar una cita con un asesor laboral después de la orientación', why: 'Los asesores revisan si puede calificar, buscan programas financiados y coordinan CTB con EDD. Lleve preguntas sobre duración, horario, costo y empleo.', prepare: 'Currículum, carta de despido y lista de ocupaciones meta del Perfil de Intereses O*NET' },
        { label: 'Hacer el Perfil de Intereses O*NET antes de la reunión', why: 'Le da al asesor una lista inicial de ocupaciones. Es gratis, tiene 30 o 60 preguntas y está en inglés o español.' }
      ]
    },
    // TODO: Spanish review — Daniel, node x.
    x: {
      keepInMind: [
        'Si los ingresos de su hogar han disminuido, podría reunir los requisitos para CalFresh. Si estudia en un colegio comunitario, pida ayuda en el Centro de Necesidades Básicas de su campus para presentar la solicitud y encontrar ayuda de emergencia.',
        'Recibir CalWORKs o General Assistance puede dar acceso automático a la exención de cuotas por el Método A.'
      ],
      options: [
        { label: 'Solicite CalFresh en BenefitsCal', why: 'Si los ingresos de su hogar han cambiado, puede solicitar CalFresh. El condado revisa la información de su hogar para determinar si cumple los requisitos y qué cantidad podría recibir.' },
        { label: "Pregunte por los apoyos de EOPS, CARE y CalWORKs", why: "Pregunte en el colegio qué programas ofrece, quién puede recibir apoyo y cómo solicitarlo." }
      ]
    }
  }
};
