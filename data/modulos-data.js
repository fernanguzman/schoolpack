/* ============================================================
   data/modulos-data.js
   Datos globales de módulos. Editar aquí para añadir/cambiar módulos.
   ============================================================ */
window.SP_MODULOS = {
  "zonas": [
    { "id": "ciclo-escolar",        "titulo": "El ciclo escolar",              "tipo": "secuencial" },
    { "id": "todos-los-dias",       "titulo": "Todos los días",                "tipo": "diario"     },
    { "id": "servicios-adicionales","titulo": "Servicios adicionales",         "tipo": "opcional"   },
    { "id": "configuracion",        "titulo": "Configuración y administración","tipo": "config"     }
  ],
  "modulos": [

    /* ── CICLO ESCOLAR ──────────────────────────────────────── */

    {
      "id": "inicio-de-ano", "nombre": "Inicio de año", "zona": "ciclo-escolar", "orden": 1,
      "icono": "settings", "descripcion_corta": "Configuración académica y financiera",
      "descripcion_home": "Define la estructura del año escolar: grados, grupos, períodos académicos, escala de calificaciones y tarifas de cobro. Es el punto de partida antes de usar cualquier otro módulo.",
      "introduccion": "Aquí se definen los parámetros que rigen el año escolar completo: la estructura de grados y grupos, la escala de calificaciones, los períodos académicos y la configuración de cobros y convenios. Estas configuraciones son el punto de partida para los demás módulos del sistema; sin ellas, no es posible registrar matrículas, valoraciones ni generar estados de cuenta correctamente.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Crear programas y escalas de valoración", "icono": "school",
          "bullets": [
            { "texto": "Definir programas según regulación del Ministerio", "icono": "check" },
            { "texto": "Establecer la escala de valoración por programa", "icono": "list" },
            { "texto": "Habilitar el registro de notas para los docentes", "icono": "eye" }
          ]
        },
        {
          "titulo": "Configurar grados y asignaturas", "icono": "layers",
          "bullets": [
            { "texto": "Crear cada grado de escolaridad", "icono": "plus" },
            { "texto": "Vincular asignaturas vigentes para el año", "icono": "link" },
            { "texto": "Asignar coordinador y tipo de valoración por área", "icono": "users" }
          ]
        },
        {
          "titulo": "Duplicar paquetes de materias", "icono": "copy",
          "bullets": [
            { "texto": "Replicar asignaturas de un grado existente", "icono": "copy" },
            { "texto": "Aplicar la configuración a un grado nuevo", "icono": "arrow-right" }
          ]
        },
      ],
      "relacionados": ["configuracion-financiera", "admisiones", "matriculas"]
    },

    {
      "id": "configuracion-financiera", "nombre": "Configuración financiera", "zona": "ciclo-escolar", "orden": 2,
      "icono": "cash", "descripcion_corta": "Cobros, cartera y facturación del año",
      "descripcion_home": "Configura las reglas financieras del año: fechas de pago, tarifas, descuentos, facturación electrónica e interfaces bancaria y contable.",
      "introduccion": "Configura las reglas financieras con las que operará el colegio durante el año: fechas de pago, descuentos, tarifas, intereses, facturación electrónica e interfaz contable. Se define al inicio de año, junto con la configuración académica.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Configurar fechas y tarifas", "icono": "calendar",
          "bullets": [
            { "texto": "Definir fechas de pago", "icono": "calendar" },
            { "texto": "Configurar tarifas automáticas e intereses", "icono": "percentage" }
          ]
        },
        {
          "titulo": "Configurar descuentos y centros de costos", "icono": "discount",
          "bullets": [
            { "texto": "Definir tipos de descuentos y becas", "icono": "discount-2" },
            { "texto": "Configurar centros de costos", "icono": "building-warehouse" }
          ]
        },
        {
          "titulo": "Configurar facturación electrónica", "icono": "file-invoice",
          "bullets": [
            { "texto": "Integrar el portal de facturación electrónica", "icono": "link" }
          ]
        },
        {
          "titulo": "Configurar interfaces bancaria y contable", "icono": "building-bank",
          "bullets": [
            { "texto": "Configurar la interfaz con bancos (Bank Agent)", "icono": "building-bank" },
            { "texto": "Configurar el exportador a contabilidad", "icono": "file-export" }
          ]
        }
      ],
      "relacionados": ["inicio-de-ano", "herramientas"]
    },

    {
      "id": "admisiones", "nombre": "Admisiones", "zona": "ciclo-escolar", "orden": 3,
      "icono": "clipboard-text", "descripcion_corta": "Pre-inscripción hasta aceptación",
      "descripcion_home": "Gestiona el ingreso de nuevos estudiantes desde el primer contacto hasta la decisión de admisión. Registra aspirantes, verifica documentos y comunica el resultado a las familias.",
      "introduccion": "Gestiona el proceso de ingreso de nuevos estudiantes desde el registro inicial del aspirante hasta la decisión final de admisión. Permite hacer seguimiento a cada solicitud, adjuntar y verificar los documentos requeridos, y comunicarse con las familias durante todo el proceso mediante notificaciones y correos automáticos. Es el primer eslabón del ciclo escolar.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Pre-inscritos", "icono": "clipboard-text",
          "bullets": [
            { "texto": "Verificar información registrada desde la web", "icono": "eye" },
            { "texto": "Modificar datos desde la parte administrativa", "icono": "edit" },
            { "texto": "Rechazar por condiciones internas del colegio", "icono": "x" }
          ]
        },
        {
          "titulo": "Aspirantes", "icono": "user-search",
          "bullets": [
            { "texto": "Verificar información del aspirante y su familia", "icono": "users" },
            { "texto": "Programar entrevistas y pruebas de admisión", "icono": "calendar-event" },
            { "texto": "Verificar documentos adjuntados por el padre", "icono": "file-check" }
          ]
        },
        {
          "titulo": "Confirmación y matrícula", "icono": "clipboard-check",
          "bullets": [
            { "texto": "Confirmar aspirantes para matrícula", "icono": "check" },
            { "texto": "Configurar asignador automático de código", "icono": "hash" },
            { "texto": "Vincular o retirar aspirantes de un grado", "icono": "user-plus" }
          ]
        },
        {
          "titulo": "Agendamiento", "icono": "calendar",
          "bullets": [
            { "texto": "Generar agenda de radicación de documentos", "icono": "calendar-plus" },
            { "texto": "Generar agenda de visitas guiadas", "icono": "calendar-event" },
            { "texto": "Bloquear o desbloquear espacios de cita", "icono": "lock" }
          ]
        }
      ],
      "relacionados": ["inicio-de-ano", "matriculas"]
    },

    {
      "id": "matriculas", "nombre": "Matrículas", "zona": "ciclo-escolar", "orden": 4,
      "icono": "file-text", "descripcion_corta": "Matrícula web, pagos y documentos",
      "descripcion_home": "Formaliza la vinculación de cada estudiante al colegio. Gestiona la matrícula en línea, los pagos, la asignación de grupos y toda la documentación del proceso.",
      "introduccion": "Centraliza el proceso de matrícula para estudiantes nuevos y continuos. Permite gestionar la matrícula en línea, asignar estudiantes a grupos y asignaturas, registrar documentos y hacer seguimiento al estado de pago de cada familia. También cubre la configuración de asignaturas por grupo, los descuentos aplicables y el traslado de estudiantes entre grupos o sedes.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Crear y administrar grupos", "icono": "users-group",
          "bullets": [
            { "texto": "Crear grupos por programa y grado", "icono": "plus" },
            { "texto": "Definir cupos y escenario", "icono": "settings" },
            { "texto": "Asignar director de grupo", "icono": "user-check" }
          ]
        },
        {
          "titulo": "Asignar asignaturas y docentes", "icono": "book",
          "bullets": [
            { "texto": "Determinar materias por grupo", "icono": "book" },
            { "texto": "Asignar docente titular y alterno", "icono": "user" },
            { "texto": "Confirmar estudiantes matriculados por materia", "icono": "users" }
          ]
        },
        {
          "titulo": "Mover estudiantes entre grupos", "icono": "arrows-exchange",
          "bullets": [
            { "texto": "Trasladar estudiante a otro grupo", "icono": "arrows-exchange" },
            { "texto": "Conservar el histórico del estudiante", "icono": "history" }
          ]
        },
        {
          "titulo": "Crear horarios de clase", "icono": "calendar",
          "bullets": [
            { "texto": "Definir día, hora y docente por grupo", "icono": "calendar" },
            { "texto": "Asignar escenario a cada clase", "icono": "map-pin" },
            { "texto": "Visualizar el horario resultante por estudiante", "icono": "eye" }
          ]
        },
        {
          "titulo": "Generar documentos y foliación", "icono": "file-check",
          "bullets": [
            { "texto": "Confirmar matrículas de forma masiva", "icono": "check" },
            { "texto": "Generar numeración de libros finales", "icono": "hash" }
          ]
        }
      ],
      "relacionados": ["admisiones", "inicio-de-ano", "valoraciones"]
    },

    /* ── TODOS LOS DÍAS ─────────────────────────────────────── */

    {
      "id": "valoraciones", "nombre": "Valoraciones", "zona": "todos-los-dias", "orden": 1,
      "icono": "clipboard-check", "descripcion_corta": "Notas, planeador y boletines",
      "descripcion_home": "Registra notas, gestiona el planeador de clase y genera boletines de desempeño. El módulo central para el trabajo académico de docentes y coordinadores durante el año.",
      "introduccion": "Permite a docentes registrar calificaciones, gestionar el planeador de clase por período y generar boletines de desempeño al cierre de cada etapa académica. Coordinadores pueden hacer seguimiento del avance por grupo, identificar estudiantes con bajo rendimiento y consultar estadísticas comparativas. Es el módulo de mayor uso durante el año escolar.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Registro de notas", "icono": "pencil",
          "bullets": [
            { "texto": "Ingresar y modificar notas por período", "icono": "edit" },
            { "texto": "Incluir observaciones y descriptores cualitativos", "icono": "notes" },
            { "texto": "Guardar y validar calificaciones ingresadas", "icono": "check" }
          ]
        },
        {
          "titulo": "Planeador de clase", "icono": "clipboard-list",
          "bullets": [
            { "texto": "Crear plan de clases por asignatura y período", "icono": "plus" },
            { "texto": "Definir competencias, logros e indicadores", "icono": "list" },
            { "texto": "Publicar para que padres y coordinadores lo vean", "icono": "eye" }
          ]
        },
        {
          "titulo": "Generación de boletines", "icono": "report",
          "bullets": [
            { "texto": "Producir boletín al cierre de cada período", "icono": "file-text" },
            { "texto": "Incluir notas, observaciones y consolidado", "icono": "list" },
            { "texto": "Distribuir a las familias", "icono": "send" }
          ]
        },
        {
          "titulo": "Estadísticas de rendimiento", "icono": "chart-bar",
          "bullets": [
            { "texto": "Consultar rendimiento por grupo y asignatura", "icono": "chart-bar" },
            { "texto": "Detectar estudiantes con bajo desempeño", "icono": "alert-circle" }
          ]
        }
      ],
      "relacionados": ["matriculas", "atencion-a-padres"]
    },

    {
      "id": "atencion-a-padres", "nombre": "Atención a padres", "zona": "todos-los-dias", "orden": 2,
      "icono": "message-circle", "descripcion_corta": "Comunicados, PQRS y correos",
      "descripcion_home": "Canal oficial de comunicación con las familias. Publica comunicados, gestiona solicitudes PQRS y envía correos segmentados a grupos de padres o cursos específicos del colegio.",
      "introduccion": "Centraliza la comunicación entre la institución y las familias. Desde aquí se gestionan los comunicados masivos en el portal de padres, las solicitudes PQRS con su seguimiento y resolución, y el envío de correos dirigidos a segmentos específicos de la comunidad educativa. Mantiene un historial completo de todas las interacciones por canal.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Enviar comunicados", "icono": "speakerphone",
          "bullets": [
            { "texto": "Crear comunicados generales, grupales o particulares", "icono": "send" },
            { "texto": "Controlar quién leyó cada comunicado", "icono": "eye" }
          ]
        },
        {
          "titulo": "Enviar correos masivos", "icono": "mail",
          "bullets": [
            { "texto": "Enviar correos a grupos de padres o estudiantes", "icono": "mail" }
          ]
        },
        {
          "titulo": "Gestionar PQRS de los padres", "icono": "headset",
          "bullets": [
            { "texto": "Crear y dar seguimiento a incidentes", "icono": "plus" },
            { "texto": "Asignar prioridad o escalar el caso", "icono": "arrow-up" },
            { "texto": "Consultar el historial completo", "icono": "history" }
          ]
        },
        {
          "titulo": "Configurar líneas de atención", "icono": "list-check",
          "bullets": [
            { "texto": "Definir qué áreas reciben las solicitudes", "icono": "building" },
            { "texto": "Asignar el responsable de cada línea", "icono": "user" }
          ]
        },
        {
          "titulo": "Banco de respuestas frecuentes", "icono": "message-2",
          "bullets": [
            { "texto": "Crear preguntas y respuestas estándar", "icono": "message-2" },
            { "texto": "Reutilizarlas en incidentes repetidos", "icono": "refresh" }
          ]
        }
      ],
      "relacionados": ["eventos", "herramientas"]
    },

    {
      "id": "eventos", "nombre": "Eventos", "zona": "todos-los-dias", "orden": 3,
      "icono": "calendar-event", "descripcion_corta": "Programación de eventos",
      "descripcion_home": "Crea y publica eventos institucionales en el calendario del portal de padres. Asigna eventos a grupos, programa recordatorios automáticos y registra la asistencia.",
      "introduccion": "Permite crear y publicar eventos institucionales en el calendario visible del portal de padres. Se pueden asociar eventos a grupos específicos o a toda la institución, definir recordatorios automáticos con antelación configurable y registrar la asistencia de estudiantes y familias el día del evento. Complementa la comunicación del módulo de Atención a padres.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Controlar el acceso al restaurante o cafetería", "icono": "id",
          "bullets": [
            { "texto": "Registrar ingreso por código de barras", "icono": "barcode" },
            { "texto": "Registrar ingreso por lector biométrico", "icono": "fingerprint" },
            { "texto": "Registrar ingreso por número de documento", "icono": "id" }
          ]
        },
        {
          "titulo": "Configurar servicios y horarios", "icono": "settings",
          "bullets": [
            { "texto": "Crear servicios de cafetería o restaurante", "icono": "plus" },
            { "texto": "Definir franja horaria de cada servicio", "icono": "clock" }
          ]
        },
        {
          "titulo": "Enviar alertas de consumo", "icono": "bell",
          "bullets": [
            { "texto": "Notificar cuándo finaliza un servicio", "icono": "bell" },
            { "texto": "Avisar si un estudiante no pasó", "icono": "alert-circle" }
          ]
        },
        {
          "titulo": "Generar reportes de consumo", "icono": "chart-bar",
          "bullets": [
            { "texto": "Consultar ingresos por fecha o grado", "icono": "calendar" },
            { "texto": "Exportar para descuentos de nómina", "icono": "file-export" }
          ]
        }
      ],
      "relacionados": ["atencion-a-padres", "herramientas"]
    },

    {
      "id": "herramientas", "nombre": "Herramientas", "zona": "todos-los-dias", "orden": 4,
      "icono": "tool", "descripcion_corta": "Cobros masivos, importador y reportes",
      "descripcion_home": "Utilidades de gestión para tareas de alto volumen: cobros masivos, importación desde Excel, exportación de reportes personalizados y copias de seguridad de la información.",
      "introduccion": "Reúne utilidades de gestión administrativa pensadas para tareas operativas de alto volumen. Desde aquí se generan cobros masivos por concepto o grupo, se importan estudiantes o notas desde Excel, se producen reportes personalizados en PDF y Excel, y se realizan copias de seguridad de la información del sistema. Es la sección de apoyo para el equipo administrativo.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Asignar servicios de forma masiva", "icono": "list-details",
          "bullets": [
            { "texto": "Asignar a grupos completos de estudiantes", "icono": "users-group" },
            { "texto": "Usar antes de matrícula o inicio de año", "icono": "calendar" }
          ]
        },
        {
          "titulo": "Ejecutar operaciones masivas", "icono": "refresh",
          "bullets": [
            { "texto": "Generar intereses mensuales", "icono": "percentage" },
            { "texto": "Generar cobros mensuales automáticos", "icono": "cash" }
          ]
        },
        {
          "titulo": "Importar archivos bancarios", "icono": "file-import",
          "bullets": [
            { "texto": "Cargar archivos de pago del banco", "icono": "file-import" },
            { "texto": "Conciliar pagos automáticamente", "icono": "check" }
          ]
        },
        {
          "titulo": "Consultar banco de reportes", "icono": "report",
          "bullets": [
            { "texto": "Acceder a reportes personalizados ya configurados", "icono": "report" }
          ]
        }
      ],
      "relacionados": ["matriculas", "valoraciones"]
    },

    /* ── SERVICIOS ADICIONALES ──────────────────────────────── */

    {
      "id": "extracurriculares", "nombre": "Extracurriculares", "zona": "servicios-adicionales", "orden": 1,
      "icono": "run", "descripcion_corta": "Gestión de actividades extracurriculares",
      "introduccion": "Administra las actividades deportivas, culturales y de formación complementaria ofrecidas por la institución. Permite crear actividades, gestionar cupos, inscribir estudiantes y registrar la asistencia a cada sesión. Facilita el seguimiento de la participación y el cobro del servicio cuando aplica.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Configurar periodos de inscripción", "icono": "calendar-stats",
          "bullets": [
            { "texto": "Definir fechas de apertura y cierre", "icono": "calendar" },
            { "texto": "Configurar características del semestre o año", "icono": "settings" }
          ]
        },
        {
          "titulo": "Cargar estudiantes de forma masiva", "icono": "users",
          "bullets": [
            { "texto": "Subir estudiantes con continuidad entre periodos", "icono": "upload" },
            { "texto": "Evitar que el padre deba reinscribirlos", "icono": "refresh" }
          ]
        },
        {
          "titulo": "Verificar preinscritos y cupos", "icono": "clipboard-list",
          "bullets": [
            { "texto": "Consultar preinscritos y tarifas", "icono": "eye" },
            { "texto": "Actualizar cupos disponibles por actividad", "icono": "chart-pie" }
          ]
        },
        {
          "titulo": "Inscribir manualmente", "icono": "edit",
          "bullets": [
            { "texto": "Buscar actividades ofertadas", "icono": "search" },
            { "texto": "Inscribir al estudiante desde la institución", "icono": "user-plus" }
          ]
        }
      ],
      "relacionados": ["matriculas", "bienestar-estudiantil"]
    },

    {
      "id": "transporte", "nombre": "Transporte", "zona": "servicios-adicionales", "orden": 2,
      "icono": "bus", "descripcion_corta": "Gestión de rutas escolares",
      "introduccion": "Permite configurar las rutas de transporte escolar con sus paradas, asignar estudiantes a cada ruta y llevar el control de pagos del servicio. Facilita la coordinación del transporte contratado o propio y mantiene actualizado el estado de cuenta de las familias que usan el servicio.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Administrar vehículos", "icono": "bus",
          "bullets": [
            { "texto": "Registrar tipo, marca y placa", "icono": "car" },
            { "texto": "Registrar características técnicas", "icono": "settings" }
          ]
        },
        {
          "titulo": "Crear y gestionar rutas", "icono": "route",
          "bullets": [
            { "texto": "Definir código y horario de ruta", "icono": "route" },
            { "texto": "Configurar paraderos y cupos asignados", "icono": "map-pin" }
          ]
        },
        {
          "titulo": "Gestionar parqueaderos", "icono": "map-pin",
          "bullets": [
            { "texto": "Asignar parqueadero", "icono": "square" },
            { "texto": "Definir capacidad y descripción", "icono": "ruler" }
          ]
        },
        {
          "titulo": "Atender solicitudes de los padres", "icono": "clipboard-text",
          "bullets": [
            { "texto": "Autorizar cambios de ruta", "icono": "route" },
            { "texto": "Autorizar cambios de recogida o entrega", "icono": "map-pin" }
          ]
        }
      ],
      "relacionados": ["matriculas", "herramientas"]
    },

    {
      "id": "bienestar-estudiantil", "nombre": "Bienestar estudiantil", "zona": "servicios-adicionales", "orden": 3,
      "icono": "heart", "descripcion_corta": "Seguimiento socioemocional",
      "introduccion": "Centraliza el seguimiento al bienestar de los estudiantes: atenciones de psicoorientación, acuerdos de convivencia, compromisos individuales y registros de incidencias disciplinarias. Permite construir un historial por estudiante que facilita la toma de decisiones y la coordinación entre orientadores, coordinadores y familias.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Registrar atención médica y psicológica", "icono": "heart",
          "bullets": [
            { "texto": "Documentar visitas a enfermería", "icono": "stethoscope" },
            { "texto": "Documentar visitas a psicología", "icono": "heart-plus" }
          ]
        },
        {
          "titulo": "Llevar el observador del alumno", "icono": "notes",
          "bullets": [
            { "texto": "Registrar observaciones de docentes", "icono": "notes" },
            { "texto": "Consultar el histórico por estudiante", "icono": "history" }
          ]
        },
        {
          "titulo": "Registrar procesos disciplinarios", "icono": "alert-triangle",
          "bullets": [
            { "texto": "Documentar el tipo de proceso", "icono": "alert-triangle" },
            { "texto": "Aplicar según el manual de convivencia", "icono": "file-text" }
          ]
        },
        {
          "titulo": "Generar reportes por categoría", "icono": "file-report",
          "bullets": [
            { "texto": "Consultar estadísticas médicas y disciplinarias", "icono": "chart-bar" },
            { "texto": "Filtrar por grupo o periodo", "icono": "filter" }
          ]
        }
      ],
      "relacionados": ["atencion-a-padres", "extracurriculares"]
    },

    {
      "id": "biblioteca", "nombre": "Biblioteca", "zona": "servicios-adicionales", "orden": 4,
      "icono": "books", "descripcion_corta": "Catálogo y préstamos",
      "introduccion": "Gestiona el inventario de recursos bibliográficos y materiales de la institución, los préstamos a estudiantes y docentes, y el control de devoluciones, multas y daños. Permite mantener un catálogo actualizado y hacer seguimiento al estado de cada ejemplar de forma centralizada.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Catalogar y controlar ejemplares", "icono": "book",
          "bullets": [
            { "texto": "Registrar cada ejemplar bajo modelo MARC2", "icono": "book" },
            { "texto": "Definir estado y disponibilidad", "icono": "tag" }
          ]
        },
        {
          "titulo": "Gestionar préstamos y devoluciones", "icono": "user-check",
          "bullets": [
            { "texto": "Controlar entradas y salidas con código de barras", "icono": "barcode" },
            { "texto": "Registrar multas", "icono": "cash" }
          ]
        },
        {
          "titulo": "Administrar lectores", "icono": "id",
          "bullets": [
            { "texto": "Controlar usuarios habilitados para préstamos", "icono": "id" }
          ]
        },
        {
          "titulo": "Consultar reportes", "icono": "report",
          "bullets": [
            { "texto": "Generar listados de ejemplares y préstamos", "icono": "list" }
          ]
        }
      ],
      "relacionados": ["herramientas", "recursos-fisicos"]
    },

    {
      "id": "tienda-virtual", "nombre": "Tienda virtual", "zona": "servicios-adicionales", "orden": 5,
      "icono": "shopping-cart", "descripcion_corta": "Venta de productos y servicios",
      "introduccion": "Permite ofrecer y vender productos del colegio a las familias a través del portal: uniformes, útiles, materiales y servicios adicionales. Las compras se integran automáticamente al estado de cuenta del estudiante, simplificando el proceso de pago y evitando la gestión manual de pedidos por parte del área administrativa.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Importar oferta de venta", "icono": "file-import",
          "bullets": [
            { "texto": "Cargar libros, uniformes o accesorios", "icono": "file-import" },
            { "texto": "Definir cantidad disponible por grado", "icono": "hash" }
          ]
        },
        {
          "titulo": "Generar listas de cupos por grado", "icono": "list-numbers",
          "bullets": [
            { "texto": "Calcular unidades según estudiantes nuevos y antiguos", "icono": "calculator" }
          ]
        },
        {
          "titulo": "Habilitar la compra a los padres", "icono": "shopping-cart",
          "bullets": [
            { "texto": "Permitir compra desde la interfaz del padre", "icono": "shopping-cart" },
            { "texto": "Notificar cuando esté listo para entrega", "icono": "bell" }
          ]
        },
        {
          "titulo": "Consultar libros y artículos comprados", "icono": "clipboard-check",
          "bullets": [
            { "texto": "Revisar qué se ha vendido y a quién", "icono": "search" }
          ]
        }
      ],
      "relacionados": ["herramientas", "atencion-a-padres"]
    },

    {
      "id": "evaluacion-institucional", "nombre": "Evaluación institucional", "zona": "servicios-adicionales", "orden": 6,
      "icono": "certificate", "descripcion_corta": "Encuestas y autoevaluación",
      "introduccion": "Herramienta para diseñar y aplicar encuestas de autoevaluación institucional dirigidas a docentes, estudiantes y padres de familia. Consolida automáticamente los resultados y los presenta en gráficas exportables, facilitando la elaboración de planes de mejoramiento y el seguimiento a los procesos de calidad institucional.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Crear encuestas y evaluaciones", "icono": "clipboard-check",
          "bullets": [
            { "texto": "Diseñar preguntas de opción múltiple o escala", "icono": "list" },
            { "texto": "Incluir preguntas abiertas", "icono": "message" }
          ]
        },
        {
          "titulo": "Definir a quién se aplica", "icono": "users",
          "bullets": [
            { "texto": "Aplicar a docentes, estudiantes o padres", "icono": "user" },
            { "texto": "Configurar autoevaluación o elección", "icono": "refresh" }
          ]
        },
        {
          "titulo": "Generar informes en tiempo real", "icono": "chart-bar",
          "bullets": [
            { "texto": "Consultar resultados por pregunta", "icono": "chart-bar" },
            { "texto": "Ver pendientes por contestar", "icono": "clock" }
          ]
        },
        {
          "titulo": "Exportar resultados", "icono": "file-export",
          "bullets": [
            { "texto": "Descargar resultados a Excel", "icono": "file-export" }
          ]
        }
      ],
      "relacionados": ["herramientas", "personal"]
    },

    {
      "id": "recursos-fisicos", "nombre": "Recursos físicos", "zona": "servicios-adicionales", "orden": 7,
      "icono": "building-warehouse", "descripcion_corta": "Inventario y reserva de espacios",
      "introduccion": "Administra los recursos físicos de la institución: inventario de activos y equipos, reserva de salones y espacios compartidos, y control de mantenimientos. Facilita la coordinación del uso de los espacios, evita conflictos de horario y mantiene actualizado el estado de cada activo registrado.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Administrar activos e inventarios", "icono": "box",
          "bullets": [
            { "texto": "Registrar ítem, familia y grupo", "icono": "box" },
            { "texto": "Asociar proveedor", "icono": "building-store" }
          ]
        },
        {
          "titulo": "Gestionar almacenes", "icono": "building-warehouse",
          "bullets": [
            { "texto": "Definir almacenes y centros de costos", "icono": "building-warehouse" },
            { "texto": "Registrar movimientos entre almacenes", "icono": "arrows-exchange" }
          ]
        },
        {
          "titulo": "Controlar activos fijos", "icono": "barcode",
          "bullets": [
            { "texto": "Controlar con placa y código de barras", "icono": "barcode" },
            { "texto": "Registrar préstamos y reservas", "icono": "calendar" }
          ]
        },
        {
          "titulo": "Administrar escenarios", "icono": "door",
          "bullets": [
            { "texto": "Definir capacidad y responsable", "icono": "door" },
            { "texto": "Establecer políticas y restricciones", "icono": "shield" }
          ]
        }
      ],
      "relacionados": ["biblioteca", "herramientas"]
    },

    /* ── CONFIGURACIÓN ──────────────────────────────────────── */

    {
      "id": "proteccion", "nombre": "Protección", "zona": "configuracion", "orden": 1,
      "icono": "shield-lock", "descripcion_corta": "Usuarios, permisos y auditoría",
      "descripcion_home": "Controla quién accede al sistema y qué puede hacer en cada módulo. Crea usuarios, asigna roles y permisos, y consulta los registros de auditoría de actividad.",
      "introduccion": "Controla quién tiene acceso al sistema y qué acciones puede realizar en cada módulo. Desde aquí se crean y administran cuentas de usuario, se asignan roles y permisos con granularidad por módulo y función, y se consultan los registros de auditoría para rastrear cambios importantes o accesos no autorizados. Es el módulo clave para la seguridad de la información institucional.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Crear y administrar usuarios", "icono": "user-plus",
          "bullets": [
            { "texto": "Crear usuarios administrativos", "icono": "user-plus" },
            { "texto": "Definir nivel de acceso (1, 2 o 3)", "icono": "shield-lock" }
          ]
        },
        {
          "titulo": "Configurar periodicidad", "icono": "alarm",
          "bullets": [
            { "texto": "Programar reinicio automático de contraseñas", "icono": "refresh" },
            { "texto": "Aplicar por grupo de usuarios", "icono": "users-group" }
          ]
        },
        {
          "titulo": "Configurar seriales", "icono": "toggle-right",
          "bullets": [
            { "texto": "Activar o desactivar condiciones del sistema", "icono": "toggle-right" },
            { "texto": "Condicionar reportes personalizados", "icono": "report" }
          ]
        },
        {
          "titulo": "Consultar el log transaccional", "icono": "history",
          "bullets": [
            { "texto": "Ver historial de creación y modificación", "icono": "history" },
            { "texto": "Revisar detalle en módulos sensibles", "icono": "eye" }
          ]
        },
        {
          "titulo": "Auditar permisos por módulo", "icono": "shield-check",
          "bullets": [
            { "texto": "Verificar accesos por usuario o grupo", "icono": "shield-check" },
            { "texto": "Revisar permisos por cada módulo", "icono": "list-check" }
          ]
        }
      ],
      "relacionados": ["personal", "control-de-acceso"]
    },

    {
      "id": "mi-institucion", "nombre": "Mi institución", "zona": "configuracion", "orden": 2,
      "icono": "building", "descripcion_corta": "Datos generales del colegio",
      "descripcion_home": "Configura los datos generales del colegio: nombre, NIT, logo, sedes y firmantes. Esta información aparece en todos los documentos y comunicados oficiales del sistema.",
      "introduccion": "Aquí se configuran los datos generales de la institución educativa: nombre, NIT, logo oficial, sedes, rectores y demás información que aparece en documentos y comunicados. También se gestionan las firmas autorizadas para documentos oficiales. Es recomendable completar este módulo al inicio, ya que sus datos se reflejan en boletines, constancias y otros documentos del sistema.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Registrar datos generales", "icono": "building",
          "bullets": [
            { "texto": "Guardar nombre, dirección y NIT", "icono": "building" },
            { "texto": "Registrar resoluciones legales", "icono": "file-text" }
          ]
        },
        {
          "titulo": "Configurar rector y secretaría", "icono": "signature",
          "bullets": [
            { "texto": "Registrar datos del rector y secretaría", "icono": "user" },
            { "texto": "Cargar firmas digitales", "icono": "signature" }
          ]
        },
        {
          "titulo": "Configurar el año lectivo", "icono": "calendar-event",
          "bullets": [
            { "texto": "Definir días festivos y año lectivo", "icono": "calendar" },
            { "texto": "Configurar centros de costos y escenarios", "icono": "building-warehouse" }
          ]
        },
        {
          "titulo": "Configurar servicios y facturación", "icono": "settings",
          "bullets": [
            { "texto": "Definir facturación por año", "icono": "cash" },
            { "texto": "Configurar interfaces del sistema", "icono": "link" }
          ]
        }
      ],
      "relacionados": ["proteccion", "personal"]
    },

    {
      "id": "personal", "nombre": "Personal", "zona": "configuracion", "orden": 3,
      "icono": "id-badge-2", "descripcion_corta": "Docentes y empleados",
      "descripcion_home": "Administra el directorio de docentes y empleados: datos personales, cargo, asignación de asignaturas y grupos, y documentos del expediente laboral de cada persona.",
      "introduccion": "Gestiona el directorio de docentes y empleados de la institución: datos personales y de contacto, cargo, asignación académica por grupo y asignatura, y documentos del expediente laboral. Este módulo es la base para que los docentes puedan acceder al sistema con sus permisos correspondientes y para que la nómina y los reportes de personal estén siempre actualizados.",
      "fuente_validada": true,
      "capacidades": [
        {
          "titulo": "Consultar información de cada persona", "icono": "id-badge-2",
          "bullets": [
            { "texto": "Ver datos personales y laborales", "icono": "id" },
            { "texto": "Ver información académica y socioeconómica", "icono": "school" }
          ]
        },
        {
          "titulo": "Gestionar hojas de vida", "icono": "file-text",
          "bullets": [
            { "texto": "Registrar postulantes a vacantes", "icono": "file-plus" },
            { "texto": "Sincronizar al admitir un postulante", "icono": "refresh" }
          ]
        },
        {
          "titulo": "Generar reportes y exportadores", "icono": "report",
          "bullets": [
            { "texto": "Generar listados y carnés", "icono": "list" },
            { "texto": "Exportar para formatos como el CIMAD", "icono": "file-export" }
          ]
        },
        {
          "titulo": "Administrar accesos", "icono": "lock",
          "bullets": [
            { "texto": "Crear usuario de inicio de sesión", "icono": "lock" }
          ]
        }
      ],
      "relacionados": ["proteccion", "mi-institucion"]
    },

    {
      "id": "control-de-acceso", "nombre": "Control de acceso", "zona": "configuracion", "orden": 4,
      "icono": "door", "descripcion_corta": "Horarios de acceso al sistema",
      "descripcion_home": "Define en qué horarios cada rol puede usar el sistema. Útil para restringir acceso fuera del horario laboral o bloquear módulos durante períodos de cierre.",
      "introduccion": "Permite definir franjas horarias en las que cada rol puede utilizar el sistema. Es especialmente útil para restringir el acceso fuera del horario laboral, bloquear módulos sensibles durante períodos de cierre o auditoría, y configurar excepciones puntuales por usuario cuando alguna tarea lo requiera. Complementa la seguridad definida en el módulo de Protección.",
      "fuente_validada": false,
      "capacidades": [
        {
          "titulo": "Registrar el acceso de empleados", "icono": "door",
          "bullets": [
            { "texto": "Controlar ingreso según documento", "icono": "id" },
            { "texto": "Registrar entrada a instalaciones", "icono": "door" }
          ]
        },
        {
          "titulo": "Configurar horarios de acceso", "icono": "clock",
          "bullets": [
            { "texto": "Definir franjas horarias permitidas", "icono": "clock" },
            { "texto": "Aplicar por empleado o grupo", "icono": "users-group" }
          ]
        },
        {
          "titulo": "Definir sitios de ingreso", "icono": "map-pin",
          "bullets": [
            { "texto": "Establecer puntos físicos habilitados", "icono": "map-pin" }
          ]
        },
        {
          "titulo": "Asignar permisos de acceso", "icono": "shield",
          "bullets": [
            { "texto": "Autorizar según horario y sitio", "icono": "shield" }
          ]
        }
      ],
      "relacionados": ["proteccion", "personal"]
    }

  ]
};
