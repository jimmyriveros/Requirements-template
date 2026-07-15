export const es = {
  appName: 'Requirements Studio',
  tagline: 'Documentación de requerimientos',

  theme: { toggle: 'Cambiar tema' },

  nav: {
    signedInAs: 'Sesión iniciada como',
    signOut: 'Cerrar sesión',
  },

  common: {
    loading: 'Cargando…',
    loadingRequirements: 'Cargando requerimientos…',
    loadingRequirement: 'Cargando requerimiento…',
  },

  setup: {
    title: 'Conecta Supabase para empezar',
    subtitle:
      'Esta app usa Supabase para guardar los requerimientos, el login y los archivos. Es gratis y toma ~3 minutos.',
    step1Title: 'Crea un proyecto en Supabase',
    step1a: 'Entra a',
    step1b: ', crea un proyecto gratis y espera a que termine de aprovisionarse.',
    step2Title: 'Ejecuta el esquema SQL',
    step2a: 'En Supabase abre',
    step2b: ', pega el contenido de',
    step2c: '(está en este proyecto) y pulsa',
    step3Title: 'Copia tus credenciales',
    step3a: 'En',
    step3b: 'copia el',
    step3c: 'y la clave',
    step3d: ', y pégalos en el archivo',
    step3e: ':',
    step4Title: 'Reinicia el servidor',
    step4a: 'Detén y vuelve a correr',
    step4b: '. Esta pantalla desaparecerá y verás el login.',
    footer:
      '¿Prefieres que lo configure yo? Pásame el Project URL y la anon key y lo dejo listo.',
  },

  auth: {
    signInTitle: 'Inicia sesión',
    signUpTitle: 'Crea tu cuenta',
    signInSubtitle: 'Accede para gestionar tus requerimientos.',
    signUpSubtitle: 'Empieza a documentar requerimientos en minutos.',
    email: 'Correo',
    emailPlaceholder: 'tucorreo@empresa.com',
    password: 'Contraseña',
    passwordPlaceholder: 'Mínimo 6 caracteres',
    signInCta: 'Entrar',
    signUpCta: 'Registrarme',
    noAccount: '¿No tienes cuenta?',
    signUpLink: 'Regístrate',
    hasAccount: '¿Ya tienes cuenta?',
    signInLink: 'Inicia sesión',
    checkEmailTitle: 'Revisa tu correo',
    checkEmailBody:
      'Te enviamos un enlace de confirmación a {{email}}. Confírmalo y luego inicia sesión.',
    backToSignIn: 'Volver al inicio de sesión',
    errInvalidCredentials: 'Correo o contraseña incorrectos.',
    errAlreadyRegistered: 'Ese correo ya está registrado. Inicia sesión.',
    errShortPassword: 'La contraseña debe tener al menos 6 caracteres.',
  },

  list: {
    title: 'Requerimientos',
    subtitle: 'Tus requerimientos documentados y en progreso.',
    addNew: 'Agregar nuevo',
    loadError: 'No se pudieron cargar los requerimientos.',
    unknownError: 'Error desconocido',
    noDescription: 'Sin descripción todavía.',
    createdOn: 'Creado el {{date}}',
    emptyTitle: 'Aún no hay requerimientos',
    emptyBody:
      'Crea tu primer requerimiento: dale un título, describe lo que quieres, responde las preguntas base y adjunta tus mockups o documentos.',
    emptyCta: 'Crear el primero',
  },

  form: {
    back: 'Volver a requerimientos',
    title: 'Nuevo requerimiento',
    subtitle:
      'Ponle título, describe lo que quieres y responde las preguntas base. Mientras más completes, menos tendrá que preguntarte después el analista.',
    missingRequired:
      'Faltan campos obligatorios (marcados con *). Revisa arriba.',
    essentialTitle: 'Lo esencial',
    essentialDesc:
      'El título y una descripción libre de lo que quieres construir.',
    titleLabel: 'Título del requerimiento',
    titlePlaceholder: 'Ej: Módulo de Promociones para el portal del comercio',
    descLabel: 'Describe lo que quieres',
    descHelp:
      'Cuéntalo con tus palabras, como se lo explicarías a alguien del equipo. No te preocupes por el formato.',
    descPlaceholder:
      'Quiero un módulo donde el comercio pueda crear promociones paso a paso…',
    filesTitle: 'Archivos y mockups',
    filesDesc:
      'Sube la carpeta del mockup navegable, un .zip, PDF o documentos con documentación base.',
    filesReady: '{{count}} archivo(s) listos para subir',
    saveDraft: 'Guardar borrador',
    saveReady: 'Guardar y marcar listo',
  },

  detail: {
    back: 'Volver a requerimientos',
    notFound: 'No se encontró el requerimiento.',
    createdOn: 'Creado el {{date}}',
    delete: 'Eliminar',
    confirmDelete:
      '¿Eliminar este requerimiento y sus archivos? Esta acción no se puede deshacer.',
    phase2Label: 'Siguiente paso (Fase 2):',
    phase2Body:
      'el agente analista leerá esta información y tus mockups, y te hará las preguntas que falten para completar la documentación. Esa capacidad se conecta en la próxima fase.',
    description: 'Descripción',
    noDescription: 'Sin descripción.',
    files: 'Archivos',
    noFiles: 'No se adjuntaron archivos.',
    baseAnswers: 'Respuestas base',
    noAnswers: 'No se respondieron preguntas base todavía.',
    open: 'Abrir',
    download: 'Descargar',
    openMockup: 'Abrir mockup',
    showFiles: 'Ver archivos',
    hideFiles: 'Ocultar',
    mockupMeta: 'Mockup navegable · {{count}} archivo(s) · {{size}}',
  },

  status: {
    draft: 'Borrador',
    ready: 'Listo para análisis',
    in_analysis: 'En análisis',
    documented: 'Documentado',
  },

  fileKind: {
    mockup: 'Mockup',
    zip: 'ZIP',
    pdf: 'PDF',
    doc: 'Documento',
    other: 'Archivo',
  },

  filePicker: {
    dropHint: 'Arrastra archivos aquí o usa los botones',
    dropSub: 'Carpeta de mockup navegable, .zip, .pdf, .doc, .md…',
    uploadFiles: 'Subir archivos',
    uploadFolder: 'Subir carpeta de mockup',
    mockupMeta: 'Mockup · {{count}} archivo(s) · {{size}}',
    removeFolder: 'Quitar carpeta',
    removeFile: 'Quitar archivo',
  },

  question: {
    select: 'Selecciona…',
    required: 'Este campo es obligatorio.',
  },

  categories: {
    context: {
      title: 'Contexto y objetivo',
      desc: 'El "por qué". Qué problema resolvemos y qué queremos lograr.',
    },
    users: {
      title: 'Usuarios y roles',
      desc: 'El "quién". Perfiles que lo usan y qué puede hacer cada uno.',
    },
    scope: {
      title: 'Alcance',
      desc: 'Los límites. Qué SÍ y qué NO incluye para evitar malentendidos.',
    },
    flow: {
      title: 'Funcionamiento y flujo',
      desc: 'El "cómo". Paso a paso, acciones, entradas y resultados.',
    },
    data: {
      title: 'Datos y reglas de negocio',
      desc: 'Qué información maneja y qué reglas gobiernan su comportamiento.',
    },
    dependencies: {
      title: 'Integraciones y dependencias',
      desc: 'De qué depende y con qué se conecta para funcionar.',
    },
    nfr: {
      title: 'Requisitos no funcionales',
      desc: 'Cómo debe comportarse: rendimiento, seguridad, dispositivos, idioma.',
    },
    acceptance: {
      title: 'Criterios de aceptación y calidad',
      desc: 'Cuándo se considera "terminado y correcto". Referencia para QA.',
    },
    planning: {
      title: 'Priorización y supuestos',
      desc: 'Prioridad, tiempos y las dudas que quedan abiertas.',
    },
  },

  questions: {
    problem: {
      label: '¿Qué problema resuelve o qué necesidad cubre?',
      help: 'Describe el dolor o la oportunidad que motiva este requerimiento.',
      placeholder:
        'Ej: los comercios no tienen forma de ver qué productos se venden juntos, así que no pueden crear promociones efectivas...',
    },
    objective: {
      label: '¿Cuál es el objetivo principal?',
      help: 'En una frase: qué debe lograr esta funcionalidad.',
      placeholder:
        'Ej: permitir al comercio crear y monitorear promociones basadas en datos reales de venta.',
    },
    value: {
      label: '¿Qué valor aporta y por qué es importante ahora?',
      help: 'Impacto en el negocio o en el usuario. Justifica la prioridad.',
    },
    success_metric: {
      label: '¿Cómo sabremos que fue exitoso?',
      help: 'Métricas o resultados observables (adopción, tiempo ahorrado, ventas, etc.).',
    },
    target_users: {
      label: '¿Quiénes usarán esta funcionalidad?',
      help: 'Roles o perfiles (ej: administrador, dueño de comercio, cajero, cliente final).',
      placeholder: 'Ej: dueño del comercio y gerente de local.',
    },
    user_story: {
      label: 'Historia de usuario principal',
      help: 'Formato: "Como [rol] quiero [acción] para [beneficio]".',
      placeholder:
        'Como dueño del comercio quiero crear una promoción en pocos pasos para aumentar las ventas del fin de semana.',
    },
    roles_permissions: {
      label: '¿Qué puede hacer cada rol? ¿Hay acciones restringidas?',
      help: 'Permisos por rol: quién puede ver, crear, editar, eliminar o aprobar.',
    },
    in_scope: {
      label: '¿Qué SÍ incluye este requerimiento?',
      help: 'Funciones, pantallas o capacidades que deben entregarse.',
    },
    out_scope: {
      label: '¿Qué NO incluye (fuera de alcance)?',
      help: 'Lo que explícitamente queda para después o no es parte de esto.',
    },
    screens: {
      label: '¿Qué pantallas o vistas principales tiene?',
      help: 'Lista breve de cada pantalla y para qué sirve.',
      placeholder:
        'Ej: Dashboard, Analítica de ventas, CRM, Inventario, Personal, Promociones, Redes sociales.',
    },
    main_flow: {
      label: 'Describe el flujo principal paso a paso',
      help: 'El "camino feliz": qué hace el usuario, en qué orden, hasta completar la tarea.',
      placeholder:
        '1) Entra a Promociones. 2) Elige tipo de oferta. 3) Define condición y premio. 4) Genera gráfica. 5) Programa fechas. 6) Publica.',
    },
    actions: {
      label: '¿Qué acciones puede hacer el usuario?',
      help: 'Botones, formularios, filtros, exportaciones, etc. y qué hace cada uno.',
    },
    inputs_outputs: {
      label: '¿Qué datos ingresa y qué resultado obtiene en cada acción?',
      help: 'Entradas → salidas y consecuencias de cada acción importante.',
    },
    alt_flows: {
      label: '¿Hay flujos alternativos o excepciones?',
      help: '¿Qué pasa si falta un dato, falla algo o el usuario cancela?',
    },
    data_entities: {
      label: '¿Qué información/datos maneja?',
      help: 'Entidades, campos, tablas o columnas relevantes.',
      placeholder:
        'Ej: promoción (nombre, tipo, condición, premio, fechas, estado), producto, cliente...',
    },
    business_rules: {
      label: '¿Qué reglas de negocio aplican?',
      help: 'Validaciones, cálculos, condiciones, límites, redondeos, fórmulas.',
      placeholder:
        'Ej: solo aplican productos de más de $9; una promo no puede solaparse con otra activa...',
    },
    states: {
      label: '¿Hay estados o cambios de estado?',
      help: 'Ciclo de vida del objeto (ej: borrador → programado → activo → finalizado).',
    },
    integrations: {
      label: '¿Se conecta con otros sistemas, APIs o módulos?',
      help: 'Servicios externos, pasarelas, otros módulos internos existentes.',
    },
    dependencies: {
      label: '¿De qué depende para funcionar?',
      help: 'Otro equipo, un dato, un permiso, una configuración previa.',
    },
    nfr: {
      label:
        '¿Hay requisitos de rendimiento, seguridad, disponibilidad o accesibilidad?',
      help: 'Tiempos de respuesta, datos sensibles, offline, idiomas, dispositivos (móvil/escritorio).',
    },
    constraints: {
      label: '¿Existen limitaciones técnicas, legales o de negocio?',
      help: 'Restricciones que el equipo debe respetar sí o sí.',
    },
    acceptance: {
      label: 'Criterios de aceptación',
      help: 'Formato recomendado (Gherkin): "Dado [contexto], Cuando [acción], Entonces [resultado esperado]".',
      placeholder:
        'Dado que soy dueño del comercio, Cuando publico una promo con fechas válidas, Entonces la promo queda activa y visible en el listado.',
    },
    edge_cases: {
      label: '¿Qué casos límite o de error debemos contemplar?',
      help: 'Mensajes, validaciones, estados vacíos, datos inválidos, permisos denegados.',
    },
    priority: {
      label: 'Prioridad',
      options: {
        critical: 'Crítica',
        high: 'Alta',
        medium: 'Media',
        low: 'Baja',
      },
    },
    deadline: {
      label: '¿Hay fecha objetivo o dependencia temporal?',
      placeholder: 'Ej: antes del cierre de trimestre / no hay fecha fija',
    },
    assumptions: {
      label: '¿Qué supuestos asumes y qué dudas quedan abiertas?',
      help: 'Todo lo que hoy es una suposición o una pregunta sin responder.',
    },
  },
}
