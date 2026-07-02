window.SP_VIDEOS = [

  /* ── GESTIÓN DE GRUPOS ──────────────────────────────────── */

  {
    "id": "matriculas-crear-grupo",
    "titulo": "Cómo crear un grupo (programa, grado, cupo, director, escenario)",
    "modulo": "matriculas",
    "subseccion": "gestion-grupos",
    "subseccion_titulo": "Gestión de grupos",
    "duracion_min": 5,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo crear un grupo escolar desde cero, definiendo el programa, grado, cupo máximo, director de grupo y el escenario en que funciona.",
    "puntos_clave": [
      "Ir a Matrículas → Grupos y seleccionar 'Nuevo grupo'",
      "Asignar programa, grado, nombre, cupo y director",
      "Vincular el escenario físico donde funciona el grupo",
      "Guardar y verificar que el grupo aparece en el listado"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-modificar-configuracion-grupo"],
    "destacado": true
  },

  {
    "id": "matriculas-modificar-configuracion-grupo",
    "titulo": "Cómo modificar la configuración de un grupo",
    "modulo": "matriculas",
    "subseccion": "gestion-grupos",
    "subseccion_titulo": "Gestión de grupos",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo editar los datos de un grupo existente, como el cupo, el director asignado o el escenario, sin afectar los estudiantes ya matriculados.",
    "puntos_clave": [
      "Buscar el grupo por nombre o grado",
      "Editar el campo que se desea cambiar",
      "Guardar y confirmar que los cambios se aplicaron"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-crear-grupo"],
    "destacado": false
  },

  {
    "id": "matriculas-eliminar-grupo",
    "titulo": "Cómo eliminar un grupo",
    "modulo": "matriculas",
    "subseccion": "gestion-grupos",
    "subseccion_titulo": "Gestión de grupos",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra el proceso para eliminar un grupo del sistema, indicando las condiciones necesarias (sin estudiantes activos) y los pasos de confirmación requeridos.",
    "puntos_clave": [
      "Verificar que el grupo no tiene estudiantes activos",
      "Seleccionar la opción de eliminar y confirmar la acción",
      "Verificar que el grupo ya no aparece en el listado"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-crear-grupo"],
    "destacado": false
  },

  {
    "id": "matriculas-confirmar-estudiantes-grupo",
    "titulo": "Cómo confirmar estudiantes en un grupo después de matrícula",
    "modulo": "matriculas",
    "subseccion": "gestion-grupos",
    "subseccion_titulo": "Gestión de grupos",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo pasar los estudiantes del estado 'pre-matriculado' a 'confirmado' en un grupo, una vez se han cumplido los requisitos de matrícula.",
    "puntos_clave": [
      "Abrir el grupo y revisar la lista de estudiantes prematriculados",
      "Seleccionar los estudiantes a confirmar",
      "Ejecutar la confirmación y verificar el cambio de estado"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-verificar-cupos-confirmar-pendientes"],
    "destacado": false
  },

  {
    "id": "matriculas-retirar-estudiante-novedad",
    "titulo": "Cómo retirar un estudiante por novedad o cancelación",
    "modulo": "matriculas",
    "subseccion": "gestion-grupos",
    "subseccion_titulo": "Gestión de grupos",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo registrar el retiro de un estudiante durante el año escolar, ingresando el motivo de la novedad y la fecha efectiva del retiro.",
    "puntos_clave": [
      "Buscar el estudiante en el grupo",
      "Seleccionar la opción de retiro y elegir el motivo",
      "Ingresar la fecha de retiro y confirmar la novedad"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-reintegrar-estudiante"],
    "destacado": false
  },

  {
    "id": "matriculas-reintegrar-estudiante",
    "titulo": "Cómo reintegrar un estudiante durante el mismo año",
    "modulo": "matriculas",
    "subseccion": "gestion-grupos",
    "subseccion_titulo": "Gestión de grupos",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo reactivar a un estudiante retirado dentro del mismo año escolar, restableciendo su acceso al sistema y sus datos académicos.",
    "puntos_clave": [
      "Buscar el estudiante por nombre o documento",
      "Verificar que el retiro es del año en curso",
      "Ejecutar el reintegro y confirmar el grupo de destino"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-retirar-estudiante-novedad"],
    "destacado": false
  },

  {
    "id": "matriculas-depurar-lista-clase",
    "titulo": "Cómo depurar una lista de clase completa",
    "modulo": "matriculas",
    "subseccion": "gestion-grupos",
    "subseccion_titulo": "Gestión de grupos",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo revisar y corregir la lista de estudiantes de un grupo, detectando duplicados, estados incorrectos o estudiantes que no deberían estar en ese grupo.",
    "puntos_clave": [
      "Abrir la lista del grupo y revisar el estado de cada estudiante",
      "Identificar registros duplicados o con errores",
      "Aplicar las correcciones necesarias y verificar el resultado"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-confirmar-estudiantes-grupo"],
    "destacado": false
  },

  /* ── ASIGNATURAS Y DOCENTES ─────────────────────────────── */

  {
    "id": "matriculas-adicionar-retirar-materia-grupo",
    "titulo": "Cómo adicionar o retirar una materia de un grupo",
    "modulo": "matriculas",
    "subseccion": "asignaturas-docentes",
    "subseccion_titulo": "Asignaturas y docentes",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo agregar una materia que falta en la malla de un grupo activo, o retirar una que no aplica, sin afectar las notas ya registradas.",
    "puntos_clave": [
      "Ir a la configuración de materias del grupo",
      "Buscar y agregar la materia faltante, o seleccionar la que se va a retirar",
      "Confirmar el cambio y verificar la malla actualizada"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-asignar-docente-titular-alterno"],
    "destacado": false
  },

  {
    "id": "matriculas-asignar-docente-titular-alterno",
    "titulo": "Cómo asignar docente titular y alterno a una materia",
    "modulo": "matriculas",
    "subseccion": "asignaturas-docentes",
    "subseccion_titulo": "Asignaturas y docentes",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo vincular el docente titular y el docente alterno a una materia dentro de un grupo, para que puedan registrar notas y asistencia.",
    "puntos_clave": [
      "Seleccionar la materia dentro del grupo",
      "Asignar el docente titular y, opcionalmente, el alterno",
      "Guardar y verificar que el docente puede ver el grupo en su panel"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-adicionar-retirar-materia-grupo", "matriculas-confirmar-matriculados-materia"],
    "destacado": false
  },

  {
    "id": "matriculas-confirmar-matriculados-materia",
    "titulo": "Cómo confirmar estudiantes matriculados en una materia",
    "modulo": "matriculas",
    "subseccion": "asignaturas-docentes",
    "subseccion_titulo": "Asignaturas y docentes",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo verificar y confirmar que los estudiantes del grupo quedaron correctamente inscritos en cada materia, para que puedan recibir notas.",
    "puntos_clave": [
      "Abrir la materia dentro del grupo",
      "Revisar el listado de estudiantes y confirmar los que aplican",
      "Verificar que el conteo coincide con el del grupo"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-asignar-docente-titular-alterno"],
    "destacado": false
  },

  {
    "id": "matriculas-duplicar-asignaturas-grupos",
    "titulo": "Cómo duplicar asignaturas entre grupos del mismo grado",
    "modulo": "matriculas",
    "subseccion": "asignaturas-docentes",
    "subseccion_titulo": "Asignaturas y docentes",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo copiar la configuración de materias y docentes de un grupo a otro del mismo grado, para agilizar la parametrización cuando hay varios grupos paralelos.",
    "puntos_clave": [
      "Seleccionar el grupo origen ya configurado",
      "Seleccionar el grupo destino al que se duplicará la configuración",
      "Revisar y ajustar los docentes si difieren entre grupos"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-asignar-docente-titular-alterno"],
    "destacado": false
  },

  /* ── CAMBIOS Y VERIFICACIÓN ─────────────────────────────── */

  {
    "id": "matriculas-cambiar-grupo-estudiante",
    "titulo": "Cómo cambiar de grupo a un estudiante (materias rotativas o electivas)",
    "modulo": "matriculas",
    "subseccion": "cambios-verificacion",
    "subseccion_titulo": "Cambios y verificación",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo trasladar a un estudiante de un grupo a otro, ya sea por cambio de materias rotativas, elección de electivas u otras razones académicas, conservando su historial.",
    "puntos_clave": [
      "Buscar el estudiante y seleccionar la opción de cambio de grupo",
      "Elegir el grupo destino y la fecha efectiva del cambio",
      "Confirmar el traslado y verificar que el estudiante aparece en el nuevo grupo"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-verificar-cupos-confirmar-pendientes"],
    "destacado": false
  },

  {
    "id": "matriculas-verificar-cupos-confirmar-pendientes",
    "titulo": "Cómo verificar cupos de un grupo y confirmar matrículas pendientes",
    "modulo": "matriculas",
    "subseccion": "cambios-verificacion",
    "subseccion_titulo": "Cambios y verificación",
    "duracion_min": 4,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo consultar la ocupación actual de un grupo (cupo total vs. ocupado) y cómo procesar las matrículas que quedaron en estado pendiente de confirmación.",
    "puntos_clave": [
      "Abrir el grupo y revisar el indicador de cupos disponibles",
      "Filtrar los estudiantes en estado pendiente",
      "Confirmar o rechazar cada matrícula pendiente"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-verificar-cupos-alumno-masivo"],
    "destacado": false
  },

  {
    "id": "matriculas-verificar-cupos-alumno-masivo",
    "titulo": "Cómo verificar cupos por alumno y confirmar de forma masiva",
    "modulo": "matriculas",
    "subseccion": "cambios-verificacion",
    "subseccion_titulo": "Cambios y verificación",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo usar la vista por alumno para revisar en qué materias o grupos tiene cupo cada estudiante, y cómo confirmar varias matrículas al mismo tiempo de forma masiva.",
    "puntos_clave": [
      "Ir a la vista de cupos por alumno",
      "Filtrar por grado o grupo para identificar pendientes",
      "Seleccionar todos los pendientes y ejecutar la confirmación masiva"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-verificar-cupos-confirmar-pendientes"],
    "destacado": false
  },

  /* ── HORARIOS Y REPORTES ────────────────────────────────── */

  {
    "id": "matriculas-crear-horario-grupo",
    "titulo": "Cómo crear el horario de clases de un grupo",
    "modulo": "matriculas",
    "subseccion": "horarios-reportes",
    "subseccion_titulo": "Horarios y reportes",
    "duracion_min": 5,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo construir el horario semanal de un grupo, asignando cada materia a un día y bloque horario, y verificando que no haya cruces de docente o escenario.",
    "puntos_clave": [
      "Abrir la herramienta de horarios y seleccionar el grupo",
      "Arrastrar cada materia al bloque horario correspondiente",
      "Verificar que no hay cruces de docente ni de escenario"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-visualizar-horario-estudiante"],
    "destacado": false
  },

  {
    "id": "matriculas-visualizar-horario-estudiante",
    "titulo": "Cómo visualizar el horario de un estudiante",
    "modulo": "matriculas",
    "subseccion": "horarios-reportes",
    "subseccion_titulo": "Horarios y reportes",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo consultar el horario personal de un estudiante, mostrando sus materias, docentes y bloques horarios organizados por día de la semana.",
    "puntos_clave": [
      "Buscar el estudiante por nombre o documento",
      "Acceder a la pestaña de horario en su perfil",
      "Verificar que el horario refleja las materias matriculadas"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-crear-horario-grupo"],
    "destacado": false
  },

  {
    "id": "matriculas-generar-foliacion-libros",
    "titulo": "Cómo generar la foliación para libros finales",
    "modulo": "matriculas",
    "subseccion": "horarios-reportes",
    "subseccion_titulo": "Horarios y reportes",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["secretaria"],
    "descripcion": "Muestra cómo generar el archivo de foliación que se usa para los libros finales de registro académico, con los datos de los estudiantes organizados por grupo y grado.",
    "puntos_clave": [
      "Ir a reportes y seleccionar 'Foliación para libros finales'",
      "Seleccionar el año, programa y grupos a incluir",
      "Exportar el archivo y verificar que los datos están completos"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-consultar-listas-clase"],
    "destacado": false
  },

  {
    "id": "matriculas-consultar-listas-clase",
    "titulo": "Cómo consultar listas de clase por grupo, grado o materia",
    "modulo": "matriculas",
    "subseccion": "horarios-reportes",
    "subseccion_titulo": "Horarios y reportes",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["secretaria"],
    "descripcion": "Explica cómo generar y exportar la lista de estudiantes de un grupo, grado o materia específica, con los datos básicos de cada alumno para uso en el aula.",
    "puntos_clave": [
      "Ir a reportes y seleccionar 'Listas de clase'",
      "Filtrar por grupo, grado o materia según la necesidad",
      "Exportar o imprimir el listado resultante"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["matriculas-generar-foliacion-libros"],
    "destacado": false
  }

];
