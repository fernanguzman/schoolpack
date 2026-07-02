/* ============================================================
   data/admisiones-data.js — Videos del módulo Admisiones

   NOTA IMPORTANTE (leer antes de publicar al cliente):
   ─────────────────────────────────────────────────────
   El contenido de este módulo proviene de la transcripción
   de una reunión interna y aún NO ha sido validado contra
   la pantalla real del sistema.
   - Las duraciones son ESTIMADAS (campo duracion_min).
   - Todos los youtube_id están en "PENDIENTE" — reemplazar
     con el ID real de cada video antes de publicar.
   - Validar títulos, descripciones y puntos_clave con el
     equipo de producto antes de que el cliente acceda.
   ============================================================ */

window.SP_VIDEOS = [

  /* ── PRE-INSCRITOS ─────────────────────────────────────── */

  {
    "id": "admisiones-verificar-informacion-web",
    "titulo": "Cómo verificar la información registrada desde la web de admisiones",
    "modulo": "admisiones",
    "subseccion": "pre-inscritos",
    "subseccion_titulo": "Pre-inscritos",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo consultar los datos que el padre de familia diligenció en el formulario web de admisiones, para revisar que la información esté completa y sea coherente antes de avanzar al siguiente paso del proceso.",
    "puntos_clave": [
      "Acceder al listado de pre-inscritos en el módulo de Admisiones",
      "Abrir el registro y revisar los campos diligenciados por la familia",
      "Identificar campos incompletos o con errores antes de avanzar"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-modificar-pre-inscrito"],
    "destacado": false
  },

  {
    "id": "admisiones-modificar-pre-inscrito",
    "titulo": "Cómo modificar la información de un pre-inscrito desde la parte administrativa",
    "modulo": "admisiones",
    "subseccion": "pre-inscritos",
    "subseccion_titulo": "Pre-inscritos",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo editar manualmente el registro de un pre-inscrito desde el panel administrativo para corregir datos incompletos o erróneos, sin necesidad de que la familia lo haga nuevamente desde el portal web.",
    "puntos_clave": [
      "Abrir el registro del pre-inscrito en el módulo de Admisiones",
      "Editar los campos con información incorrecta o faltante",
      "Guardar los cambios y confirmar que quedaron registrados"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-verificar-informacion-web"],
    "destacado": false
  },

  {
    "id": "admisiones-pasar-siguiente-fase",
    "titulo": "Cómo pasar manualmente un registro a la siguiente fase",
    "modulo": "admisiones",
    "subseccion": "pre-inscritos",
    "subseccion_titulo": "Pre-inscritos",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra el procedimiento para avanzar un pre-inscrito a la fase de aspirante de forma manual desde el panel administrativo, útil para colegios que gestionan las inscripciones de forma presencial o sin formulario web.",
    "puntos_clave": [
      "Seleccionar el registro del pre-inscrito a avanzar",
      "Usar la opción para mover a la siguiente fase del proceso",
      "Confirmar que el registro aparece ahora en el listado de aspirantes"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": [],
    "destacado": false
  },

  {
    "id": "admisiones-rechazar-pre-inscrito",
    "titulo": "Cómo rechazar un pre-inscrito por condiciones internas del colegio",
    "modulo": "admisiones",
    "subseccion": "pre-inscritos",
    "subseccion_titulo": "Pre-inscritos",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo registrar el rechazo de un pre-inscrito cuando no cumple con los requisitos o criterios internos del colegio, dejando un registro del estado y el motivo del rechazo para trazabilidad.",
    "puntos_clave": [
      "Abrir el registro del pre-inscrito a rechazar",
      "Seleccionar la opción de rechazo e indicar el motivo",
      "Confirmar que el registro queda en estado rechazado"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": [],
    "destacado": false
  },

  {
    "id": "admisiones-verificar-recibo-inscripcion",
    "titulo": "Cómo verificar el recibo de inscripción según el valor del formulario",
    "modulo": "admisiones",
    "subseccion": "pre-inscritos",
    "subseccion_titulo": "Pre-inscritos",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo consultar y verificar el recibo de pago de inscripción asociado al formulario web, para confirmar que el valor pagado por la familia corresponde exactamente al configurado para el grado solicitado.",
    "puntos_clave": [
      "Abrir el registro del pre-inscrito",
      "Acceder a la sección de recibo o pago de inscripción",
      "Verificar que el monto coincide con el valor configurado para el grado"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": [],
    "destacado": false
  },

  /* ── ASPIRANTES ────────────────────────────────────────── */

  {
    "id": "admisiones-verificar-informacion-aspirante",
    "titulo": "Cómo verificar la información completa del aspirante y su familia",
    "modulo": "admisiones",
    "subseccion": "aspirantes",
    "subseccion_titulo": "Aspirantes",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo revisar el perfil completo de un aspirante, incluyendo los datos del padre, madre, responsable económico y acudientes, para verificar que toda la información esté correcta y completa antes de continuar el proceso de selección.",
    "puntos_clave": [
      "Abrir el registro del aspirante en el módulo de Admisiones",
      "Navegar entre las pestañas de datos del aspirante y su grupo familiar",
      "Verificar que padre, madre, responsable económico y acudientes estén registrados",
      "Identificar información faltante antes de avanzar al proceso de selección"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-modificar-visualizar-informacion", "admisiones-verificar-documentos-adjuntos"],
    "destacado": true
  },

  {
    "id": "admisiones-programar-entrevista-pruebas",
    "titulo": "Cómo programar fecha de entrevista y pruebas de admisión para el aspirante",
    "modulo": "admisiones",
    "subseccion": "aspirantes",
    "subseccion_titulo": "Aspirantes",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo asignar una fecha y hora de entrevista o prueba de admisión a un aspirante específico dentro de los espacios disponibles en la agenda del sistema, con notificación automática opcional a la familia.",
    "puntos_clave": [
      "Abrir el registro del aspirante a citar",
      "Ir a la sección de programación de entrevistas o pruebas",
      "Seleccionar fecha y hora del espacio disponible en la agenda",
      "Confirmar la cita — el sistema puede notificar a la familia por correo"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-registrar-resultado-seleccion"],
    "destacado": false
  },

  {
    "id": "admisiones-crear-aspirante-manual",
    "titulo": "Cómo crear manualmente un aspirante",
    "modulo": "admisiones",
    "subseccion": "aspirantes",
    "subseccion_titulo": "Aspirantes",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo registrar un aspirante directamente desde el panel administrativo sin que la familia haya diligenciado un formulario web, útil para colegios con proceso de admisiones presencial o sin inscripción en línea.",
    "puntos_clave": [
      "Ir a Admisiones → Aspirantes → Nuevo aspirante",
      "Ingresar los datos del estudiante y del grupo familiar",
      "Seleccionar el grado al que aspira y el año lectivo",
      "Guardar el registro y continuar con el proceso de selección"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-verificar-informacion-aspirante"],
    "destacado": false
  },

  {
    "id": "admisiones-modificar-visualizar-informacion",
    "titulo": "Cómo modificar o visualizar información ya registrada por el padre de familia",
    "modulo": "admisiones",
    "subseccion": "aspirantes",
    "subseccion_titulo": "Aspirantes",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo acceder a los datos registrados por la familia en el portal para consultarlos en modo lectura o editarlos desde el lado administrativo cuando se requiere corregir un campo específico.",
    "puntos_clave": [
      "Abrir el registro del aspirante",
      "Ver el modo lectura para consulta sin cambios",
      "Activar edición para corregir un campo específico",
      "Guardar y registrar quién realizó la modificación"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-verificar-informacion-aspirante"],
    "destacado": false
  },

  {
    "id": "admisiones-eliminar-aspirante-duplicado",
    "titulo": "Cómo eliminar un registro de aspirante duplicado",
    "modulo": "admisiones",
    "subseccion": "aspirantes",
    "subseccion_titulo": "Aspirantes",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo identificar y eliminar un registro duplicado de aspirante cuando la familia se inscribió más de una vez, para mantener el listado limpio y evitar confusiones durante el proceso de selección.",
    "puntos_clave": [
      "Buscar el aspirante con filtros para identificar el duplicado",
      "Determinar cuál de los dos registros es el correcto",
      "Eliminar el registro duplicado desde la opción correspondiente"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-buscar-aspirante-filtros"],
    "destacado": false
  },

  {
    "id": "admisiones-buscar-aspirante-filtros",
    "titulo": "Cómo buscar un aspirante usando filtros de búsqueda",
    "modulo": "admisiones",
    "subseccion": "aspirantes",
    "subseccion_titulo": "Aspirantes",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo usar los filtros disponibles en el módulo de Admisiones para localizar rápidamente un aspirante por nombre, número de documento, grado al que aspira u otros criterios de búsqueda.",
    "puntos_clave": [
      "Ir al listado de aspirantes en el módulo de Admisiones",
      "Aplicar filtros por nombre, documento o grado solicitado",
      "Abrir el registro del aspirante encontrado"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-eliminar-aspirante-duplicado"],
    "destacado": false
  },

  {
    "id": "admisiones-rechazar-grupo-familiar",
    "titulo": "Cómo rechazar el grupo familiar en la sección de inscripciones",
    "modulo": "admisiones",
    "subseccion": "aspirantes",
    "subseccion_titulo": "Aspirantes",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo registrar el rechazo de un aspirante a nivel del grupo familiar en la sección de inscripciones, cuando la familia no cumple los requisitos del colegio o desiste voluntariamente del proceso.",
    "puntos_clave": [
      "Abrir el registro del aspirante o grupo familiar",
      "Seleccionar la opción de rechazo en la sección de inscripciones",
      "Registrar el motivo del rechazo para trazabilidad"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": [],
    "destacado": false
  },

  {
    "id": "admisiones-verificar-documentos-adjuntos",
    "titulo": "Cómo verificar los documentos que el padre de familia adjuntó desde la web",
    "modulo": "admisiones",
    "subseccion": "aspirantes",
    "subseccion_titulo": "Aspirantes",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo revisar los archivos que la familia cargó en el formulario web (fotos, documentos de identidad, certificados escolares) para verificar que estén completos, legibles y correspondan a los exigidos.",
    "puntos_clave": [
      "Abrir el registro del aspirante",
      "Navegar a la sección de documentos adjuntos",
      "Abrir y revisar cada archivo subido por la familia",
      "Marcar como verificado o solicitar reenvío si algún documento está incompleto"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-verificar-informacion-aspirante"],
    "destacado": false
  },

  {
    "id": "admisiones-registrar-resultado-seleccion",
    "titulo": "Cómo registrar el resultado de entrevistas y pruebas de selección interna",
    "modulo": "admisiones",
    "subseccion": "aspirantes",
    "subseccion_titulo": "Aspirantes",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo ingresar en el sistema el resultado de las entrevistas o pruebas de admisión aplicadas al aspirante, para dejar registro formal del proceso de selección antes de tomar la decisión de admitir o rechazar.",
    "puntos_clave": [
      "Abrir el registro del aspirante entrevistado",
      "Ir a la sección de resultados de entrevistas o pruebas",
      "Registrar el puntaje o resultado obtenido",
      "Guardar el registro para continuar con la decisión de admisión"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-programar-entrevista-pruebas"],
    "destacado": false
  },

  /* ── CONFIRMACIÓN Y MATRÍCULA DE ASPIRANTES ────────────── */

  {
    "id": "admisiones-confirmar-aspirantes-matricula",
    "titulo": "Cómo confirmar aspirantes que ya fueron adicionados para el proceso de matrícula",
    "modulo": "admisiones",
    "subseccion": "confirmacion-matricula",
    "subseccion_titulo": "Confirmación y matrícula de aspirantes",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo confirmar formalmente a los aspirantes preseleccionados para que queden habilitados e inicien el proceso de matrícula, incluyendo los pasos de validación requeridos antes de ejecutar la confirmación individual o masiva.",
    "puntos_clave": [
      "Ir al listado de aspirantes preseleccionados para matrícula",
      "Revisar que la información y documentos estén completos",
      "Ejecutar la confirmación individual o masiva de aspirantes",
      "Los aspirantes confirmados quedan disponibles para el módulo de Matrículas"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-vincular-retirar-aspirantes-grado"],
    "destacado": false
  },

  {
    "id": "admisiones-configurar-codigo-estudiante",
    "titulo": "Cómo configurar el asignador automático de código de estudiante",
    "modulo": "admisiones",
    "subseccion": "confirmacion-matricula",
    "subseccion_titulo": "Confirmación y matrícula de aspirantes",
    "duracion_min": 4,
    "nivel": "avanzado",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo configurar la regla de asignación automática del código interno de estudiante que el sistema genera al confirmar un aspirante para matrícula, definiendo el prefijo, número de dígitos y consecutivo.",
    "puntos_clave": [
      "Acceder a la configuración del asignador de código en Admisiones",
      "Definir el formato del código: prefijo, número de dígitos y consecutivo",
      "Guardar la configuración y verificar con un aspirante de prueba"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-confirmar-aspirantes-matricula"],
    "destacado": false
  },

  {
    "id": "admisiones-vincular-retirar-aspirantes-grado",
    "titulo": "Cómo vincular o retirar aspirantes preseleccionados de un grado específico",
    "modulo": "admisiones",
    "subseccion": "confirmacion-matricula",
    "subseccion_titulo": "Confirmación y matrícula de aspirantes",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo agregar o quitar aspirantes de la lista de preseleccionados para un grado específico, cuando hay cambios en la disponibilidad de cupos o en la decisión de admisión tomada por el colegio.",
    "puntos_clave": [
      "Ir al grado correspondiente en la sección de confirmación",
      "Vincular un aspirante disponible al grado o retirarlo si ya no aplica",
      "Verificar el estado actualizado del listado de preseleccionados"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-confirmar-aspirantes-matricula"],
    "destacado": false
  },

  /* ── AGENDAMIENTO ──────────────────────────────────────── */

  {
    "id": "admisiones-generar-agenda-radicacion",
    "titulo": "Cómo generar agenda para radicación de documentos",
    "modulo": "admisiones",
    "subseccion": "agendamiento",
    "subseccion_titulo": "Agendamiento (radicación y visitas)",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo crear y configurar la agenda de espacios disponibles para que las familias agenden su cita de radicación de documentos, definiendo fechas, horarios e intervalos de atención por jornada.",
    "puntos_clave": [
      "Ir a Admisiones → Agendamiento → Radicación de documentos",
      "Definir el rango de fechas y el horario de atención",
      "Configurar la duración de cada espacio o cita",
      "Guardar la agenda para que quede disponible en el portal de familias"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-reagendar-radicacion", "admisiones-bloquear-desbloquear-agenda"],
    "destacado": false
  },

  {
    "id": "admisiones-reagendar-radicacion",
    "titulo": "Cómo reagendar un espacio de radicación de documentos",
    "modulo": "admisiones",
    "subseccion": "agendamiento",
    "subseccion_titulo": "Agendamiento (radicación y visitas)",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo mover una cita de radicación ya asignada a una familia a un nuevo espacio de fecha u hora disponible en la agenda, para gestionar cambios de último momento sin afectar los demás turnos.",
    "puntos_clave": [
      "Localizar la cita de radicación a reagendar",
      "Seleccionar un nuevo espacio disponible en la agenda",
      "Confirmar el cambio y notificar a la familia si aplica"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-generar-agenda-radicacion", "admisiones-bloquear-desbloquear-agenda"],
    "destacado": false
  },

  {
    "id": "admisiones-bloquear-desbloquear-agenda",
    "titulo": "Cómo bloquear y desbloquear espacios de agenda de radicación",
    "modulo": "admisiones",
    "subseccion": "agendamiento",
    "subseccion_titulo": "Agendamiento (radicación y visitas)",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo marcar espacios específicos de la agenda como no disponibles por ausencia del personal, festivos u otras causas, y cómo volver a habilitarlos cuando la situación se resuelva.",
    "puntos_clave": [
      "Abrir la vista de la agenda de radicación",
      "Seleccionar el espacio a bloquear y confirmar la acción",
      "Para desbloquear, seleccionar el espacio bloqueado y habilitarlo nuevamente"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-generar-agenda-radicacion", "admisiones-eliminar-fecha-agenda"],
    "destacado": false
  },

  {
    "id": "admisiones-eliminar-fecha-agenda",
    "titulo": "Cómo eliminar una fecha completa de la agenda de radicación",
    "modulo": "admisiones",
    "subseccion": "agendamiento",
    "subseccion_titulo": "Agendamiento (radicación y visitas)",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo eliminar todos los espacios de un día completo de la agenda de radicación, útil cuando se cancela la jornada por un evento institucional, día no laborable o cierre imprevisto de la institución.",
    "puntos_clave": [
      "Ir a la agenda de radicación y seleccionar la fecha a eliminar",
      "Confirmar la eliminación de todos los espacios del día",
      "Verificar que las familias con cita en esa fecha sean notificadas o reasignadas"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-bloquear-desbloquear-agenda"],
    "destacado": false
  },

  {
    "id": "admisiones-generar-agenda-visitas",
    "titulo": "Cómo generar agenda para visitas guiadas individuales",
    "modulo": "admisiones",
    "subseccion": "agendamiento",
    "subseccion_titulo": "Agendamiento (radicación y visitas)",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo crear la agenda de espacios para que las familias agenden una visita guiada al colegio, configurando fechas, horarios disponibles y la capacidad máxima de participantes por cada visita.",
    "puntos_clave": [
      "Ir a Admisiones → Agendamiento → Visitas guiadas",
      "Definir fechas, horarios y cupos por visita",
      "Guardar la agenda para que las familias puedan agendar desde el portal"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-reagendar-bloquear-visitas"],
    "destacado": false
  },

  {
    "id": "admisiones-reagendar-bloquear-visitas",
    "titulo": "Cómo reagendar, bloquear o desbloquear espacios de cita de visitas",
    "modulo": "admisiones",
    "subseccion": "agendamiento",
    "subseccion_titulo": "Agendamiento (radicación y visitas)",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo gestionar los espacios de visita guiada ya creados en la agenda: mover una cita asignada a un nuevo horario, bloquear espacios no disponibles y volver a habilitarlos cuando sea necesario.",
    "puntos_clave": [
      "Localizar la cita de visita a modificar en la agenda",
      "Reagendar a un nuevo espacio disponible o bloquear el espacio",
      "Desbloquear un espacio bloqueado cuando vuelva a estar disponible"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-generar-agenda-visitas"],
    "destacado": false
  },

  /* ── REPORTES Y CONFIGURACIÓN ──────────────────────────── */

  {
    "id": "admisiones-reportes-rechazados-entrevistas",
    "titulo": "Cómo consultar el listado de aspirantes rechazados y la programación de entrevistas",
    "modulo": "admisiones",
    "subseccion": "reportes-configuracion",
    "subseccion_titulo": "Reportes y configuración",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo acceder a los reportes del módulo de Admisiones para consultar el listado de aspirantes rechazados y ver la programación de entrevistas agendadas, con opciones de filtro por fecha, grado y estado.",
    "puntos_clave": [
      "Ir a Admisiones → Reportes",
      "Seleccionar el reporte de rechazados o de programación de entrevistas",
      "Aplicar filtros por fecha, grado o estado del aspirante",
      "Exportar el reporte en Excel o PDF si se necesita"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-configurar-correo-notificaciones"],
    "destacado": false
  },

  {
    "id": "admisiones-configurar-correo-notificaciones",
    "titulo": "Cómo configurar la cuenta de correo para notificaciones del módulo de admisiones",
    "modulo": "admisiones",
    "subseccion": "reportes-configuracion",
    "subseccion_titulo": "Reportes y configuración",
    "duracion_min": 5,
    "nivel": "avanzado",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo configurar la cuenta de correo electrónico desde la cual el sistema envía notificaciones automáticas a las familias durante el proceso de admisiones: confirmaciones de cita, resultados de selección y comunicados.",
    "puntos_clave": [
      "Ir a la configuración del módulo de Admisiones",
      "Ingresar los datos del servidor de correo (SMTP, puerto, credenciales)",
      "Hacer una prueba de envío para verificar que la configuración es correcta",
      "Guardar los cambios para que las notificaciones automáticas funcionen"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["admisiones-reportes-rechazados-entrevistas"],
    "destacado": false
  }

];
