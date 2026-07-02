/* data/valoraciones-data.js — Videos del módulo Valoraciones */
window.SP_VIDEOS = [
  {
    "id": "val-ingresar-notas",
    "titulo": "Cómo ingresar notas por período",
    "modulo": "valoraciones",
    "subseccion": "ingreso-de-notas",
    "subseccion_titulo": "Ingreso de notas",
    "duracion_min": 5,
    "nivel": "basico",
    "rol": ["docente"],
    "descripcion": "Guía paso a paso para que el docente ingrese las notas de sus estudiantes en el período activo, incluyendo notas parciales y definitivas.",
    "puntos_clave": [
      "Ir al módulo de Valoraciones y seleccionar la asignatura",
      "Seleccionar el período académico activo",
      "Ingresar notas parciales o definitivas por estudiante",
      "Guardar los cambios antes de salir",
      "Ver el promedio calculado automáticamente"
    ],
    "youtube_id": "dQw4w9WgXcQ",
    "relacionados": ["val-modificar-nota", "val-estadisticas"],
    "destacado": true
  },
  {
    "id": "val-modificar-nota",
    "titulo": "Modificar una nota ya guardada",
    "modulo": "valoraciones",
    "subseccion": "ingreso-de-notas",
    "subseccion_titulo": "Ingreso de notas",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["docente", "coordinador"],
    "descripcion": "Explica cómo corregir una nota que ya fue guardada, incluyendo los casos que requieren aprobación del coordinador.",
    "puntos_clave": [
      "Abrir la lista de notas del grupo y asignatura",
      "Seleccionar el estudiante cuya nota se va a corregir",
      "Editar el valor y guardar el cambio",
      "Si el período está cerrado, se genera solicitud de corrección",
      "El coordinador aprueba la corrección desde su vista"
    ],
    "youtube_id": "jNQXAC9IVRw",
    "relacionados": ["val-ingresar-notas", "val-planeador"],
    "destacado": false
  },
  {
    "id": "val-estadisticas",
    "titulo": "Ver estadísticas de rendimiento por grupo",
    "modulo": "valoraciones",
    "subseccion": "ingreso-de-notas",
    "subseccion_titulo": "Ingreso de notas",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["coordinador", "rector"],
    "descripcion": "Muestra cómo acceder a los reportes de rendimiento académico por grupo, asignatura y período, con gráficas de distribución de notas.",
    "puntos_clave": [
      "Ir a Valoraciones → Estadísticas",
      "Filtrar por grado, grupo o asignatura",
      "Ver distribución de notas y promedios",
      "Identificar estudiantes con bajo rendimiento",
      "Exportar el reporte en Excel o PDF"
    ],
    "youtube_id": "9bZkp7q19f0",
    "relacionados": ["val-ingresar-notas", "val-boletin-generar"],
    "destacado": false
  },
  {
    "id": "val-planeador",
    "titulo": "Crear y publicar un planeador de clase",
    "modulo": "valoraciones",
    "subseccion": "planeador",
    "subseccion_titulo": "Planeador de clase",
    "duracion_min": 7,
    "nivel": "intermedio",
    "rol": ["docente"],
    "descripcion": "Explica cómo el docente crea el planeador de clase con competencias, logros e indicadores, y lo publica para que sea visible en el portal de padres.",
    "puntos_clave": [
      "Ir a Valoraciones → Planeador",
      "Seleccionar la asignatura y el período",
      "Agregar logros e indicadores de desempeño",
      "Asociar actividades y recursos didácticos",
      "Publicar el planeador para que sea visible a padres"
    ],
    "youtube_id": "dQw4w9WgXcQ",
    "relacionados": ["val-ingresar-notas", "val-boletin-generar"],
    "destacado": false
  },
  {
    "id": "val-boletin-generar",
    "titulo": "Generar y enviar boletines de desempeño",
    "modulo": "valoraciones",
    "subseccion": "boletines",
    "subseccion_titulo": "Boletines",
    "duracion_min": 6,
    "nivel": "basico",
    "rol": ["secretaria", "coordinador"],
    "descripcion": "Muestra cómo generar los boletines al cerrar un período, revisarlos y enviarlos a los padres por correo o publicarlos en el portal.",
    "puntos_clave": [
      "Verificar que todas las notas estén ingresadas",
      "Ir a Valoraciones → Boletines y seleccionar el período",
      "Previsualizar el boletin antes de enviarlo",
      "Enviar masivamente a todos los padres o por grupo",
      "Los padres reciben el boletín en su portal y por correo"
    ],
    "youtube_id": "jNQXAC9IVRw",
    "relacionados": ["val-estadisticas", "val-planeador"],
    "destacado": false
  }
];
