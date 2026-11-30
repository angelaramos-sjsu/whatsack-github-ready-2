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
        { label: 'Presentar la FAFSA o la Solicitud del California Dream Act', why: 'Es el primer paso para Pell Grant, Cal Grant, la exención de cuotas y la mayoría de la ayuda del campus. Podría calificar aunque su familia nunca haya solicitado ayuda.', prepare: 'Elija el año académico en que piensa estudiar. Consulte qué año fiscal y qué documentos pide su solicitud.' },
        { label: 'Preguntar en su preparatoria sobre el requisito de completar la FAFSA/CADAA', why: 'Con el requisito All In, las preparatorias deben confirmar que cada estudiante de último año completó una solicitud de ayuda o decidió no presentarla. Su consejero o centro de carreras puede ayudarle.' },
        { label: 'Si le interesa Ohlone College, revisar sus pasos de admisión', why: 'Cualquier graduado de preparatoria de California puede solicitar ingreso. Ohlone tiene un proceso de ayuda de siete pasos y otorga automáticamente la exención de cuotas según la FAFSA/CADAA.' }
      ]
    },
    // TODO: Spanish review — Sofia, node b.
    b: {
      keepInMind: [
        'Es común no tener una decisión todavía: el 36 por ciento de las personas adultas que fueron a la universidad elegiría otro campo si pudiera empezar de nuevo.',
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
        'Cada community college de California tiene un Centro de Necesidades Básicas; 136,868 estudiantes lo usaron en otoño de 2024.',
        'La cercanía (46%) y el costo (39%) son las dos razones principales por las que las personas adultas eligen dónde estudiar. “Cerca y no muy caro” es un buen primer filtro.'
      ],
      options: [
        { label: 'Revisar si califica para California College Promise Grant (exención de cuotas)', why: 'La California College Promise Grant puede eximir las cuotas de inscripción a estudiantes que cumplan los requisitos. Consulte en su colegio cómo solicitarla para el año en que piensa estudiar.' },
        { label: 'Solicitar Ohlone Promise Scholarship (estudiantes de último año de preparatorias públicas de Tri-City)', why: 'La financia una donación y puede cubrir matrícula, libros y cuotas de hasta 60 unidades durante dos años. Podría calificar con promedio de 2.0, FAFSA o CADAA presentada, una carta de recomendación y dos ensayos breves. Para conservarla, debe tomar 15 unidades por semestre y reunirse con un consejero.', prepare: 'Carta de recomendación de un director, maestro o consejero; dos ensayos; confirmación de FAFSA/CADAA' },
        { label: 'Comparar los programas Promise del condado de Santa Clara si prefiere estudiar en San José', why: 'San José Promise 60 (SJCC) cubre matrícula, cuotas, libros y un pase VTA. First 2 Free (EVC) cubre solo la matrícula. Ambos requieren que sea estudiante nuevo de tiempo completo y mantenga un promedio de 2.0.' },
        { label: 'Preguntar al Centro de Necesidades Básicas por comida, transporte y ayuda de emergencia', why: 'El centro de Ohlone ayuda con CalFresh, distribuye alimentos, ofrece orientación individual y acepta solicitudes de ayuda de emergencia de hasta $500. Ha ayudado a casi 4,000 hogares.' }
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
        'Presente una solicitud, no las dos. FAFSA: ciudadanos, residentes permanentes, personas con visa T y otros no ciudadanos elegibles. CADAA: personas indocumentadas, DACA vigente o vencido, visa U, TPS, AB 540 y familias de estatus mixto que prefieren no presentar FAFSA.',
        'Revise los requisitos de cada solicitud. Si tiene dudas sobre cuál completar, consulte con el personal de ayuda financiera.',
        'Consulte los requisitos y las fechas prioritarias de Cal Grant para el año de ayuda. Pregunte en su escuela cómo envía su promedio.',
        '“Promise Grant” puede referirse a dos cosas: la exención estatal de cuotas (mantenga promedio de 2.0) y los programas Promise locales (estudiante nuevo de tiempo completo).'
      ],
      options: [
        { label: 'Decidir entre FAFSA y CADAA con la lista de elegibilidad de CSAC', why: 'Los dos formularios permiten solicitar la misma ayuda estatal. Elegir el correcto ayuda a evitar que rechacen la solicitud y protege la información familiar.' },
        { label: 'Asistir a un taller gratis de Cash for College para recibir ayuda en persona', why: 'El personal capacitado ayuda a las familias a completar la FAFSA o CADAA paso a paso. Esta ayuda práctica puede aumentar la cantidad de solicitudes completadas y las inscripciones.', prepare: 'Elija el año académico en que piensa estudiar. Consulte qué año fiscal y qué documentos pide su solicitud.' },
        { label: 'Confirmar que enviaron su promedio para Cal Grant', why: 'Las preparatorias y colegios suelen enviar los promedios electrónicamente, pero si falta puede perder Cal Grant. Verifique su cuenta WebGrants 4 Students.' },
        { label: 'Solicitar EOPS después de inscribirse', why: 'EOPS ofrece consejería, vales para libros, subvenciones e inscripción prioritaria a estudiantes de bajos ingresos, de primera generación o con barreras educativas. Ohlone acepta a estudiantes indocumentados.' }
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
        'En California hay 464 estudiantes por cada consejero escolar. No basta con decir “pregunte a su consejero”; mencione a las personas cuyo trabajo es ayudar con esto.',
        'El 31 por ciento de estudiantes de EOPS obtiene un título de asociado y el 22 por ciento obtiene un título y se transfiere, frente al 12 por ciento de estudiantes comparables.',
        'Si necesita ayuda con algún paso de su solicitud de admisión, pregunte en la oficina de consejería de su escuela o en la oficina de admisiones de la universidad.'
      ],
      options: [
        { label: 'Reservar un taller gratuito y bilingüe de Cash for College', why: 'Consulte el calendario de talleres para recibir ayuda individual con la FAFSA o la CADAA.' },
        { label: 'Unirse a un programa de primer año que reúne varios apoyos', why: 'First Year Experience de Evergreen Valley ofrece la exención de cuotas, una subvención de $500, inscripción prioritaria y préstamo de libros si presenta FAFSA/CADAA. EOPS de Ohlone ofrece consejería, vales para libros y ayuda con la transferencia.' },
        { label: 'Llamar a la línea de ayuda de CSAC para preguntas sobre ayuda financiera', why: 'El personal estatal responde preguntas directamente sobre FAFSA, CADAA y Cal Grant.' },
        { label: 'Preguntar en Dreamer o EOPS del campus si le preocupa la situación migratoria', why: 'San José City College publica un contacto de EOPS/Dreamer. Ohlone tiene Servicios de Apoyo Dreamers y una guía de solicitud AB 540.' }
      ]
    },
    // TODO: Spanish review — Sofia, node h.
    h: {
      keepInMind: [
        'Entre el 10 y el 40 por ciento de quienes planean ir al colegio no se inscribe en otoño; la cifra es alrededor del 40 por ciento para quienes planean ir a un community college.',
        'Los recordatorios para tareas concretas redujeron la pérdida de inscripción en 21 por ciento en Georgia State. Una lista con fechas ayuda.',
        'La exención de cuotas y la beca Promise dependen de completar FAFSA/CADAA; Promise también requiere inscribirse de tiempo completo.'
      ],
      options: [
        { label: 'Confirmar la oferta de ayuda financiera y resolver cualquier retención de verificación', why: 'Los colegios suelen pedir documentos adicionales por correo electrónico, como declaraciones de impuestos, certificados de agencias o expedientes. Si no responde, la ayuda se demora y podrían cancelar su inscripción por falta de pago.', prepare: 'Transcripción de impuestos del IRS o declaración firmada, certificado de la agencia si recibe beneficios públicos y expedientes académicos anteriores' },
        { label: 'Completar la orientación, ubicación y su primer plan educativo', why: 'La mayoría de los colegios lo requiere antes de dar inscripción prioritaria. La reunión con el consejero también cumple las reglas de la beca Promise.' },
        { label: 'Enviar su expediente final de preparatoria', why: 'Se necesita para verificar el promedio de Cal Grant, la elegibilidad de Promise y la ubicación en cursos.' },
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
        { label: 'Reservar una cita para orientación sobre necesidades básicas', why: 'El equipo ofrece ayuda individual no clínica para encontrar comida, vivienda, transporte, higiene, salud y fondos de emergencia. En Ohlone hay una persona coordinadora y un pasante con maestría en trabajo social.' },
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
        'Los certificados de community college todavía pueden calificar para la exención de cuotas y Cal Grant C. Las clases sin crédito de Ohlone no cuestan matrícula y se pueden repetir.',
        'Las personas adultas que dejaron sus estudios suelen dar prioridad a horarios flexibles y a terminar rápido (47 por ciento para cada opción).'
      ],
      options: [
        { label: 'Preguntar en el centro de empleo por una beca WIOA para capacitación', why: 'Cubre la matrícula de programas en la lista estatal de proveedores aprobados. Después de la orientación, puede comprobar su situación con una carta de despido o documentos de desempleo.' },
        { label: 'Usar cursos gratuitos de certificados en línea de NOVAworks', why: 'NOVAworks ofrece acceso a IBM SkillsBuild y LinkedIn Learning para personas que buscan empleo. Puede estudiar tecnología mientras organiza un programa financiado.' },
        { label: 'Presentar FAFSA/CADAA para un certificado de community college', why: 'Las personas adultas pueden calificar para la exención de cuotas y Cal Grant C (capacitación técnica). Las clases sin crédito de Ohlone no cuestan matrícula y se pueden repetir.' }
      ]
    },
    // TODO: Spanish review — Daniel, node d.
    d: {
      keepInMind: [
        'Hay clases nocturnas y en línea, pero estudiar medio tiempo por cuenta propia quizá no califique para CTB, que requiere unas 20 horas semanales o 12 unidades. Los programas aprobados por centros de empleo tienen sus propias reglas de horario.',
        'La capacitación en línea puede aprobarse para CTB si cumple los requisitos de su tipo de programa.',
        'En una encuesta de California de 2026, el 53 por ciento de las personas interesadas dijo que los horarios de clase eran una barrera muy importante y el 43 por ciento mencionó sus responsabilidades laborales.'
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
        'El caso de EDD de 2026 muestra el orden: evaluación, orientación laboral, plan de capacitación y luego solicitud de CTB.'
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
        { label: 'Preguntar en el colegio por EOPS/CARE/CalWORKs', why: 'Si la familia recibe CalWORKs, los programas CalWORKs del campus pueden ofrecer subvenciones, ayuda para cuidado infantil y consejería a estudiantes en capacitación laboral.' }
      ]
    }
  }
};
