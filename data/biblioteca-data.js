window.SP_VIDEOS = [

  /* ── CATALOGACIÓN ───────────────────────────────────────── */

  {
    "id": "biblioteca-crear-ejemplar",
    "titulo": "Cómo crear un ejemplar (catalogación en línea)",
    "modulo": "biblioteca",
    "subseccion": "catalogacion",
    "subseccion_titulo": "Catalogación",
    "duracion_min": 5,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo registrar un nuevo ejemplar en el catálogo de la biblioteca, ingresando título, autor, ISBN, clasificación y la información bibliográfica completa.",
    "puntos_clave": [
      "Ir a Biblioteca → Catálogo → Nuevo ejemplar",
      "Ingresar los datos bibliográficos: título, autor, ISBN, editorial",
      "Clasificar el ejemplar por área o colección",
      "Guardar y verificar que aparece en el catálogo"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["biblioteca-modificar-ejemplar"],
    "destacado": true
  },

  {
    "id": "biblioteca-modificar-ejemplar",
    "titulo": "Cómo modificar un ejemplar",
    "modulo": "biblioteca",
    "subseccion": "catalogacion",
    "subseccion_titulo": "Catalogación",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo editar los datos de un ejemplar ya registrado, como la clasificación, la descripción o el número de copias disponibles.",
    "puntos_clave": [
      "Buscar el ejemplar en el catálogo",
      "Editar los campos que se desean actualizar",
      "Guardar y confirmar los cambios"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["biblioteca-crear-ejemplar", "biblioteca-eliminar-ejemplar"],
    "destacado": false
  },

  {
    "id": "biblioteca-eliminar-ejemplar",
    "titulo": "Cómo eliminar un ejemplar",
    "modulo": "biblioteca",
    "subseccion": "catalogacion",
    "subseccion_titulo": "Catalogación",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo dar de baja un ejemplar del catálogo, verificando que no tiene préstamos activos y registrando el motivo de la baja (deterioro, pérdida, descarte).",
    "puntos_clave": [
      "Buscar el ejemplar y verificar que no tiene préstamos activos",
      "Seleccionar la opción de eliminación y el motivo de baja",
      "Confirmar la baja y verificar que ya no aparece en el catálogo"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["biblioteca-modificar-ejemplar"],
    "destacado": false
  },

  {
    "id": "biblioteca-cambiar-estado-ejemplar",
    "titulo": "Cómo cambiar el estado de un ejemplar (nuevo, usado)",
    "modulo": "biblioteca",
    "subseccion": "catalogacion",
    "subseccion_titulo": "Catalogación",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo actualizar el estado físico de un ejemplar en el catálogo, cambiando su condición de nuevo a usado u otros estados disponibles.",
    "puntos_clave": [
      "Buscar el ejemplar en el catálogo",
      "Cambiar el campo de estado físico al valor correcto",
      "Guardar y verificar el cambio"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["biblioteca-modificar-ejemplar"],
    "destacado": false
  },

  /* ── LECTORES ───────────────────────────────────────────── */

  {
    "id": "biblioteca-registrar-lector",
    "titulo": "Cómo registrar un lector",
    "modulo": "biblioteca",
    "subseccion": "lectores",
    "subseccion_titulo": "Lectores",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo registrar a un nuevo lector en el sistema de biblioteca, ya sea estudiante, docente o empleado, para habilitarlo a realizar préstamos.",
    "puntos_clave": [
      "Ir a Biblioteca → Lectores → Registrar lector",
      "Buscar a la persona por documento o nombre",
      "Confirmar el tipo de lector y el número de préstamos permitidos",
      "Guardar y verificar que el lector queda habilitado"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["biblioteca-registrar-prestamo"],
    "destacado": false
  },

  /* ── PRÉSTAMOS Y DEVOLUCIONES ───────────────────────────── */

  {
    "id": "biblioteca-registrar-prestamo",
    "titulo": "Cómo registrar un préstamo",
    "modulo": "biblioteca",
    "subseccion": "prestamos-devoluciones",
    "subseccion_titulo": "Préstamos y devoluciones",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo registrar el préstamo de un ejemplar a un lector, verificando la disponibilidad del libro y la fecha de devolución esperada.",
    "puntos_clave": [
      "Buscar el lector y verificar que no tiene préstamos vencidos",
      "Buscar el ejemplar y verificar que está disponible",
      "Registrar el préstamo con la fecha de devolución",
      "Confirmar y entregar el libro al lector"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["biblioteca-registrar-devolucion"],
    "destacado": false
  },

  {
    "id": "biblioteca-registrar-devolucion",
    "titulo": "Cómo registrar una devolución",
    "modulo": "biblioteca",
    "subseccion": "prestamos-devoluciones",
    "subseccion_titulo": "Préstamos y devoluciones",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo registrar la devolución de un ejemplar prestado, verificando si se devuelve en las condiciones adecuadas y si hay multa por devolución tardía.",
    "puntos_clave": [
      "Buscar el préstamo activo por lector o por ejemplar",
      "Verificar la condición del ejemplar al recibirlo",
      "Registrar la devolución y aplicar multa si corresponde"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["biblioteca-registrar-prestamo", "biblioteca-registrar-multa"],
    "destacado": false
  },

  {
    "id": "biblioteca-registrar-multa",
    "titulo": "Cómo registrar una multa",
    "modulo": "biblioteca",
    "subseccion": "prestamos-devoluciones",
    "subseccion_titulo": "Préstamos y devoluciones",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo registrar una multa por devolución tardía o por daño de un ejemplar, ya sea como sanción en días de suspensión de préstamos o como cobro económico.",
    "puntos_clave": [
      "Abrir el préstamo vencido o dañado",
      "Seleccionar el tipo de multa (días o valor económico)",
      "Registrar la multa y notificar al lector"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["biblioteca-registrar-devolucion"],
    "destacado": false
  },

  /* ── REPORTES ───────────────────────────────────────────── */

  {
    "id": "biblioteca-consultar-listado-ejemplares",
    "titulo": "Cómo consultar el listado de ejemplares",
    "modulo": "biblioteca",
    "subseccion": "reportes",
    "subseccion_titulo": "Reportes",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo consultar y exportar el inventario completo de la biblioteca, filtrando por colección, estado o disponibilidad.",
    "puntos_clave": [
      "Ir a Biblioteca → Reportes → Listado de ejemplares",
      "Aplicar filtros por colección, estado o disponibilidad",
      "Exportar el inventario en el formato requerido"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["biblioteca-consultar-prestamos-lectores"],
    "destacado": false
  },

  {
    "id": "biblioteca-consultar-prestamos-lectores",
    "titulo": "Cómo consultar el listado de préstamos y lectores",
    "modulo": "biblioteca",
    "subseccion": "reportes",
    "subseccion_titulo": "Reportes",
    "duracion_min": 2,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo generar el reporte de préstamos activos, históricos y lectores con multas pendientes, para el control y seguimiento de la circulación bibliográfica.",
    "puntos_clave": [
      "Ir a Biblioteca → Reportes → Préstamos y lectores",
      "Filtrar por estado (activo, vencido, devuelto) o por lector",
      "Exportar o imprimir el listado resultante"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["biblioteca-consultar-listado-ejemplares"],
    "destacado": false
  }

];
