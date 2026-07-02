window.SP_VIDEOS = [

  /* ── CONFIGURACIÓN DE SERVICIOS ─────────────────────────── */

  {
    "id": "eventos-crear-servicio-cafeteria",
    "titulo": "Cómo crear un servicio de cafetería o restaurante",
    "modulo": "eventos",
    "subseccion": "configuracion-servicios",
    "subseccion_titulo": "Configuración de servicios",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo registrar un nuevo servicio de alimentación (desayuno, almuerzo, refrigerio, etc.) en el sistema, definiendo su nombre, tipo y los grupos o grados a los que aplica.",
    "puntos_clave": [
      "Ir a Eventos → Servicios → Nuevo servicio",
      "Ingresar nombre, tipo y descripción del servicio",
      "Definir los grados o grupos que pueden usar este servicio",
      "Guardar y verificar que el servicio quedó disponible"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["eventos-asociar-servicio-grupo"],
    "destacado": true
  },

  {
    "id": "eventos-asociar-servicio-grupo",
    "titulo": "Cómo asociar un servicio a un grupo de servicios",
    "modulo": "eventos",
    "subseccion": "configuracion-servicios",
    "subseccion_titulo": "Configuración de servicios",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo vincular un servicio individual a un grupo de servicios ya creado, para que los estudiantes que pertenecen a ese grupo lo tengan disponible automáticamente.",
    "puntos_clave": [
      "Abrir el grupo de servicios al que se asociará el servicio",
      "Buscar y agregar el servicio individual al grupo",
      "Verificar que el servicio aparece en la lista del grupo"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["eventos-crear-servicio-cafeteria", "eventos-establecer-horario-servicio"],
    "destacado": false
  },

  {
    "id": "eventos-establecer-horario-servicio",
    "titulo": "Cómo establecer el horario de cada servicio",
    "modulo": "eventos",
    "subseccion": "configuracion-servicios",
    "subseccion_titulo": "Configuración de servicios",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo definir los horarios de inicio y fin de cada servicio (por ejemplo, almuerzo de 12:00 a 13:30), para que el control de acceso y las alertas funcionen correctamente.",
    "puntos_clave": [
      "Abrir el servicio y ir a la configuración de horario",
      "Definir la hora de inicio y fin para cada día de la semana",
      "Guardar y verificar que el horario quedó activo"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["eventos-asociar-servicio-grupo"],
    "destacado": false
  },

  /* ── CONTROL DE ACCESO AL RESTAURANTE ──────────────────── */

  {
    "id": "eventos-registro-codigo-barras",
    "titulo": "Cómo registrar el ingreso por código de barras",
    "modulo": "eventos",
    "subseccion": "control-acceso-restaurante",
    "subseccion_titulo": "Control de acceso al restaurante",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo usar el lector de código de barras del carné estudiantil para registrar el ingreso de un estudiante a un servicio de alimentación.",
    "puntos_clave": [
      "Seleccionar el servicio activo en la pantalla de control",
      "Pasar el carné por el lector de código de barras",
      "Verificar que el sistema registra el ingreso correctamente"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["eventos-registro-biometrico", "eventos-registro-documento"],
    "destacado": false
  },

  {
    "id": "eventos-registro-biometrico",
    "titulo": "Cómo registrar el ingreso por lector biométrico",
    "modulo": "eventos",
    "subseccion": "control-acceso-restaurante",
    "subseccion_titulo": "Control de acceso al restaurante",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo configurar y usar el lector de huella dactilar para registrar el ingreso de estudiantes a los servicios de alimentación, en instituciones que tienen este dispositivo.",
    "puntos_clave": [
      "Verificar que el lector biométrico está conectado y reconocido",
      "Seleccionar el servicio activo en la pantalla de control",
      "Pedir al estudiante que pase el dedo por el lector para registrar el ingreso"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["eventos-registro-codigo-barras"],
    "destacado": false
  },

  {
    "id": "eventos-registro-documento",
    "titulo": "Cómo registrar el ingreso por número de documento",
    "modulo": "eventos",
    "subseccion": "control-acceso-restaurante",
    "subseccion_titulo": "Control de acceso al restaurante",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo registrar manualmente el ingreso de un estudiante al servicio ingresando su número de documento, útil cuando el carné o el biométrico no están disponibles.",
    "puntos_clave": [
      "Seleccionar el servicio activo",
      "Ingresar el número de documento del estudiante en el campo de búsqueda",
      "Confirmar el ingreso manualmente"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["eventos-registro-codigo-barras"],
    "destacado": false
  },

  /* ── ALERTAS Y REPORTES ─────────────────────────────────── */

  {
    "id": "eventos-configurar-alertas-padres",
    "titulo": "Cómo configurar el envío de alertas a padres cuando finaliza un servicio",
    "modulo": "eventos",
    "subseccion": "alertas-reportes",
    "subseccion_titulo": "Alertas y reportes",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo activar y configurar las notificaciones automáticas que se envían al padre de familia cada vez que su hijo ingresa o consume un servicio de alimentación.",
    "puntos_clave": [
      "Ir a la configuración de alertas del servicio",
      "Activar la notificación al padre y seleccionar el canal (SMS, correo, push)",
      "Definir el mensaje y el momento del envío (al ingresar o al finalizar)",
      "Verificar con un caso de prueba"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": [],
    "destacado": false
  },

  {
    "id": "eventos-consultar-reporte-ingresos",
    "titulo": "Cómo consultar el reporte de ingresos por fecha, grado o servicio",
    "modulo": "eventos",
    "subseccion": "alertas-reportes",
    "subseccion_titulo": "Alertas y reportes",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo generar el reporte de ingresos al servicio, filtrando por fecha, grado o tipo de servicio, para revisar la asistencia y los consumos del período.",
    "puntos_clave": [
      "Ir a reportes del módulo de eventos",
      "Seleccionar los filtros: fecha, grado o servicio",
      "Consultar el reporte y exportarlo si se necesita"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["eventos-exportar-nomina-descuentos"],
    "destacado": false
  },

  {
    "id": "eventos-exportar-nomina-descuentos",
    "titulo": "Cómo exportar el reporte de nómina para descuentos",
    "modulo": "eventos",
    "subseccion": "alertas-reportes",
    "subseccion_titulo": "Alertas y reportes",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo exportar el consolidado de consumos del período en el formato requerido para procesar los descuentos de nómina de los empleados que usan el servicio de alimentación.",
    "puntos_clave": [
      "Seleccionar el período y el servicio a incluir en el reporte",
      "Exportar el archivo en el formato requerido por nómina",
      "Verificar que el archivo incluye todos los consumos del período"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["eventos-consultar-reporte-ingresos"],
    "destacado": false
  },

  {
    "id": "eventos-consultar-no-ingresaron-devolucion",
    "titulo": "Cómo consultar quiénes no ingresaron a un servicio para devolución de dinero",
    "modulo": "eventos",
    "subseccion": "alertas-reportes",
    "subseccion_titulo": "Alertas y reportes",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo identificar los estudiantes que no usaron un servicio de alimentación en una fecha específica, para gestionar la devolución del dinero o el crédito correspondiente.",
    "puntos_clave": [
      "Ir al reporte de ausencias de servicio",
      "Filtrar por fecha y servicio",
      "Exportar el listado de ausentes para el proceso de devolución"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["eventos-consultar-reporte-ingresos"],
    "destacado": false
  }

];
