window.SP_VIDEOS = [

  /* ── ACTIVOS E INVENTARIOS ──────────────────────────────── */

  {
    "id": "recursos-fisicos-registrar-item-inventario",
    "titulo": "Cómo registrar un ítem de inventario",
    "modulo": "recursos-fisicos",
    "subseccion": "activos-inventarios",
    "subseccion_titulo": "Activos e inventarios",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo registrar un artículo nuevo en el inventario del colegio, ingresando nombre, categoría, unidad de medida, cantidad y el almacén al que pertenece.",
    "puntos_clave": [
      "Ir a Recursos físicos → Inventario → Nuevo ítem",
      "Ingresar nombre, categoría y unidad de medida",
      "Definir la cantidad inicial y el almacén de origen",
      "Guardar y verificar que el ítem queda en el inventario"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["recursos-fisicos-asociar-proveedor"],
    "destacado": true
  },

  {
    "id": "recursos-fisicos-asociar-proveedor",
    "titulo": "Cómo asociar un proveedor a un ítem",
    "modulo": "recursos-fisicos",
    "subseccion": "activos-inventarios",
    "subseccion_titulo": "Activos e inventarios",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo vincular el proveedor habitual de un artículo de inventario, para facilitar el seguimiento de compras y la gestión de pedidos.",
    "puntos_clave": [
      "Abrir el ítem de inventario",
      "Ir a la sección de proveedor y buscar el proveedor registrado",
      "Asociar el proveedor y guardar"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["recursos-fisicos-registrar-item-inventario"],
    "destacado": false
  },

  /* ── ALMACENES ──────────────────────────────────────────── */

  {
    "id": "recursos-fisicos-crear-almacen",
    "titulo": "Cómo crear un almacén y asignar su responsable",
    "modulo": "recursos-fisicos",
    "subseccion": "almacenes",
    "subseccion_titulo": "Almacenes",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo registrar un almacén o bodega en el sistema, asignándole un nombre, ubicación y el empleado responsable de su gestión.",
    "puntos_clave": [
      "Ir a Recursos físicos → Almacenes → Nuevo almacén",
      "Ingresar nombre, ubicación y código del almacén",
      "Asignar el responsable del almacén",
      "Guardar y verificar que el almacén está disponible para recibir ítems"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["recursos-fisicos-movimiento-item-almacenes"],
    "destacado": false
  },

  {
    "id": "recursos-fisicos-movimiento-item-almacenes",
    "titulo": "Cómo registrar el movimiento de un ítem entre almacenes",
    "modulo": "recursos-fisicos",
    "subseccion": "almacenes",
    "subseccion_titulo": "Almacenes",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo registrar el traslado de un artículo desde un almacén origen a uno destino, actualizando automáticamente las cantidades en ambos almacenes.",
    "puntos_clave": [
      "Ir a movimientos y seleccionar 'Traslado entre almacenes'",
      "Seleccionar el ítem, la cantidad y el almacén origen y destino",
      "Confirmar el movimiento y verificar las cantidades actualizadas"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["recursos-fisicos-crear-almacen"],
    "destacado": false
  },

  /* ── ACTIVOS FIJOS ──────────────────────────────────────── */

  {
    "id": "recursos-fisicos-registrar-activo-fijo",
    "titulo": "Cómo registrar un activo fijo con placa y código de barras",
    "modulo": "recursos-fisicos",
    "subseccion": "activos-fijos",
    "subseccion_titulo": "Activos fijos",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo dar de alta un activo fijo (computador, proyector, mueble, etc.) en el sistema, asignándole placa de inventario, código de barras y sus datos de adquisición.",
    "puntos_clave": [
      "Ir a Recursos físicos → Activos fijos → Nuevo activo",
      "Ingresar nombre, categoría, placa y código de barras",
      "Agregar datos de adquisición: fecha, proveedor, valor",
      "Guardar y verificar que el activo queda registrado"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["recursos-fisicos-prestamo-reserva-activo"],
    "destacado": false
  },

  {
    "id": "recursos-fisicos-prestamo-reserva-activo",
    "titulo": "Cómo registrar un préstamo o reserva de un activo",
    "modulo": "recursos-fisicos",
    "subseccion": "activos-fijos",
    "subseccion_titulo": "Activos fijos",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo registrar el préstamo temporal de un activo fijo a un empleado o docente, con la fecha de entrega y la fecha de devolución esperada.",
    "puntos_clave": [
      "Seleccionar el activo y elegir la opción de préstamo",
      "Buscar el solicitante y definir las fechas de préstamo y devolución",
      "Confirmar el préstamo y registrar la entrega"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["recursos-fisicos-registrar-activo-fijo"],
    "destacado": false
  },

  /* ── ESCENARIOS ─────────────────────────────────────────── */

  {
    "id": "recursos-fisicos-crear-escenario",
    "titulo": "Cómo crear un escenario y definir su capacidad",
    "modulo": "recursos-fisicos",
    "subseccion": "escenarios",
    "subseccion_titulo": "Escenarios",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Explica cómo registrar un escenario (salón, laboratorio, cancha, auditorio, etc.) en el sistema, definiendo su nombre, tipo y capacidad máxima de personas.",
    "puntos_clave": [
      "Ir a Recursos físicos → Escenarios → Nuevo escenario",
      "Ingresar nombre, tipo y capacidad del escenario",
      "Guardar y verificar que queda disponible para asignación de grupos"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["recursos-fisicos-politicas-restricciones-escenario"],
    "destacado": false
  },

  {
    "id": "recursos-fisicos-politicas-restricciones-escenario",
    "titulo": "Cómo establecer políticas y restricciones de un escenario",
    "modulo": "recursos-fisicos",
    "subseccion": "escenarios",
    "subseccion_titulo": "Escenarios",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["coordinador_administrativo"],
    "descripcion": "Muestra cómo definir las reglas de uso de un escenario, como los días y horarios disponibles, las restricciones de acceso y los requisitos para su reserva.",
    "puntos_clave": [
      "Abrir el escenario y acceder a la configuración de políticas",
      "Definir los días y horarios de disponibilidad",
      "Establecer restricciones de acceso o condiciones de reserva",
      "Guardar y verificar que las políticas aplican en el sistema de horarios"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["recursos-fisicos-crear-escenario"],
    "destacado": false
  }

];
