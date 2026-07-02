window.SP_VIDEOS = [

  /* ── VEHÍCULOS ──────────────────────────────────────────── */

  {
    "id": "transporte-registrar-vehiculo",
    "titulo": "Cómo registrar un vehículo (tipo, marca, placa, características)",
    "modulo": "transporte",
    "subseccion": "vehiculos",
    "subseccion_titulo": "Vehículos",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo registrar un vehículo de la flota escolar en el sistema, ingresando tipo, marca, placa, capacidad y otras características relevantes para la operación.",
    "puntos_clave": [
      "Ir a Transporte → Vehículos → Registrar nuevo",
      "Ingresar tipo, marca, placa y capacidad del vehículo",
      "Agregar características adicionales (año, color, propietario)",
      "Guardar y verificar que el vehículo queda disponible para asignar a rutas"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["transporte-crear-ruta"],
    "destacado": true
  },

  /* ── RUTAS ──────────────────────────────────────────────── */

  {
    "id": "transporte-crear-ruta",
    "titulo": "Cómo crear una ruta con código y horario",
    "modulo": "transporte",
    "subseccion": "rutas",
    "subseccion_titulo": "Rutas",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo registrar una nueva ruta de transporte escolar, asignándole un código identificador, el vehículo que la opera y los horarios de recogida y entrega.",
    "puntos_clave": [
      "Ir a Transporte → Rutas → Nueva ruta",
      "Ingresar código, nombre y asignar el vehículo",
      "Definir horarios de recogida (mañana) y entrega (tarde)",
      "Guardar y verificar que la ruta queda activa"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["transporte-configurar-paraderos", "transporte-asignar-cupos-ruta"],
    "destacado": false
  },

  {
    "id": "transporte-configurar-paraderos",
    "titulo": "Cómo configurar paraderos de una ruta",
    "modulo": "transporte",
    "subseccion": "rutas",
    "subseccion_titulo": "Rutas",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo agregar los puntos de parada (paraderos) de una ruta existente, definiendo el nombre del paradero, la dirección y el orden de recorrido.",
    "puntos_clave": [
      "Abrir la ruta y acceder a la sección de paraderos",
      "Agregar cada paradero con nombre, dirección y orden",
      "Verificar que el recorrido queda en el orden correcto"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["transporte-crear-ruta"],
    "destacado": false
  },

  {
    "id": "transporte-asignar-cupos-ruta",
    "titulo": "Cómo asignar cupos a una ruta",
    "modulo": "transporte",
    "subseccion": "rutas",
    "subseccion_titulo": "Rutas",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo definir el número máximo de cupos disponibles en una ruta, para controlar la capacidad del vehículo y gestionar listas de espera si es necesario.",
    "puntos_clave": [
      "Abrir la ruta y editar el campo de cupos disponibles",
      "Ingresar el número de cupos según la capacidad del vehículo",
      "Guardar y verificar que el sistema controla la disponibilidad"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["transporte-crear-ruta"],
    "destacado": false
  },

  /* ── DESPLAZAMIENTOS ESPECIALES ─────────────────────────── */

  {
    "id": "transporte-registrar-cambio-ruta-especial",
    "titulo": "Cómo registrar un cambio de ruta especial",
    "modulo": "transporte",
    "subseccion": "desplazamientos-especiales",
    "subseccion_titulo": "Desplazamientos especiales",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo registrar el cambio temporal de ruta de un estudiante para un día específico, por ejemplo cuando va a ser recogido en una dirección diferente a la habitual.",
    "puntos_clave": [
      "Buscar el estudiante y seleccionar la opción de cambio especial",
      "Indicar la fecha y la ruta o paradero de destino alternativo",
      "Confirmar y notificar al conductor si aplica"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["transporte-autorizar-desplazamiento-especial"],
    "destacado": false
  },

  {
    "id": "transporte-autorizar-desplazamiento-especial",
    "titulo": "Cómo autorizar un desplazamiento especial",
    "modulo": "transporte",
    "subseccion": "desplazamientos-especiales",
    "subseccion_titulo": "Desplazamientos especiales",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo revisar y autorizar una solicitud de desplazamiento especial enviada por un padre de familia desde el portal, para que el conductor quede informado del cambio.",
    "puntos_clave": [
      "Ir a la bandeja de solicitudes de desplazamientos especiales",
      "Revisar los detalles de la solicitud",
      "Autorizar o rechazar y notificar al padre"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["transporte-registrar-cambio-ruta-especial"],
    "destacado": false
  },

  /* ── PARQUEADEROS ───────────────────────────────────────── */

  {
    "id": "transporte-asignar-parqueadero",
    "titulo": "Cómo asignar un parqueadero y definir su capacidad",
    "modulo": "transporte",
    "subseccion": "parqueaderos",
    "subseccion_titulo": "Parqueaderos",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo registrar un parqueadero en el sistema, asignándole un código, nombre y capacidad máxima de vehículos para el control de acceso.",
    "puntos_clave": [
      "Ir a Transporte → Parqueaderos → Nuevo",
      "Ingresar nombre, código y capacidad del parqueadero",
      "Guardar y verificar que queda disponible para asignación"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": [],
    "destacado": false
  },

  /* ── SOLICITUDES DE PADRES ──────────────────────────────── */

  {
    "id": "transporte-gestionar-solicitud-cambio-ruta",
    "titulo": "Cómo gestionar una solicitud de cambio de ruta",
    "modulo": "transporte",
    "subseccion": "solicitudes-padres",
    "subseccion_titulo": "Solicitudes de padres",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo revisar y procesar una solicitud de cambio de ruta permanente enviada por un padre desde el portal, verificando disponibilidad y confirmando el traslado.",
    "puntos_clave": [
      "Ir a la bandeja de solicitudes de transporte",
      "Revisar la solicitud de cambio de ruta y verificar cupos en la ruta destino",
      "Aprobar o rechazar la solicitud y notificar al padre"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["transporte-gestionar-solicitud-recogida-entrega"],
    "destacado": false
  },

  {
    "id": "transporte-gestionar-solicitud-recogida-entrega",
    "titulo": "Cómo gestionar una solicitud de cambio de recogida o entrega",
    "modulo": "transporte",
    "subseccion": "solicitudes-padres",
    "subseccion_titulo": "Solicitudes de padres",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo procesar solicitudes de padres que piden modificar el punto o el horario de recogida o entrega de su hijo, ya sea de forma temporal o permanente.",
    "puntos_clave": [
      "Abrir la solicitud de cambio de recogida o entrega",
      "Verificar que el nuevo paradero o horario está disponible",
      "Aprobar el cambio y notificar al conductor y al padre"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["transporte-gestionar-solicitud-cambio-ruta"],
    "destacado": false
  }

];
