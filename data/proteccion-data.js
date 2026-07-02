window.SP_VIDEOS = [

  /* ── USUARIOS ───────────────────────────────────────────── */

  {
    "id": "proteccion-crear-usuario-administrativo",
    "titulo": "Cómo crear un usuario administrativo",
    "modulo": "proteccion",
    "subseccion": "usuarios",
    "subseccion_titulo": "Usuarios",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["administrador_ti"],
    "descripcion": "Explica cómo registrar un nuevo usuario administrativo en el sistema, asignándole nombre, correo, contraseña temporal y el perfil de acceso correspondiente a su cargo.",
    "puntos_clave": [
      "Ir a Protección → Usuarios → Nuevo usuario",
      "Ingresar nombre, correo y datos de identificación",
      "Asignar el perfil de acceso y el nivel correspondiente",
      "Guardar y notificar al usuario sus credenciales de ingreso"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["proteccion-definir-nivel-acceso"],
    "destacado": true
  },

  {
    "id": "proteccion-definir-nivel-acceso",
    "titulo": "Cómo definir el nivel de acceso de un usuario (1, 2 o 3)",
    "modulo": "proteccion",
    "subseccion": "usuarios",
    "subseccion_titulo": "Usuarios",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["administrador_ti"],
    "descripcion": "Muestra cómo asignar el nivel de acceso de un usuario (nivel 1: consulta, nivel 2: operación, nivel 3: administración), determinando qué acciones puede ejecutar en cada módulo.",
    "puntos_clave": [
      "Abrir el perfil del usuario en Protección",
      "Seleccionar el nivel de acceso: 1, 2 o 3",
      "Revisar qué módulos y acciones habilita cada nivel",
      "Guardar y verificar los permisos resultantes"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["proteccion-crear-usuario-administrativo", "proteccion-verificar-permisos-modulo"],
    "destacado": false
  },

  {
    "id": "proteccion-organizar-grupos-focales",
    "titulo": "Cómo organizar usuarios por grupos focales",
    "modulo": "proteccion",
    "subseccion": "usuarios",
    "subseccion_titulo": "Usuarios",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["administrador_ti"],
    "descripcion": "Explica cómo agrupar usuarios en grupos focales para facilitar la asignación masiva de permisos y la administración de equipos con las mismas funciones.",
    "puntos_clave": [
      "Ir a Protección → Grupos focales → Nuevo grupo",
      "Asignar un nombre y descripción al grupo focal",
      "Agregar los usuarios que pertenecen a ese grupo",
      "Definir los permisos del grupo y aplicar a todos sus miembros"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["proteccion-definir-nivel-acceso"],
    "destacado": false
  },

  /* ── PERIODICIDAD Y SERIALES ─────────────────────────────── */

  {
    "id": "proteccion-configurar-reinicio-contrasenas",
    "titulo": "Cómo configurar el reinicio automático de contraseñas",
    "modulo": "proteccion",
    "subseccion": "periodicidad-seriales",
    "subseccion_titulo": "Periodicidad y seriales",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["administrador_ti"],
    "descripcion": "Muestra cómo establecer la periodicidad con la que el sistema solicitará a los usuarios que cambien su contraseña, como medida de seguridad institucional.",
    "puntos_clave": [
      "Ir a Protección → Configuración de seguridad",
      "Definir el número de días entre cambios de contraseña obligatorios",
      "Activar la política y verificar que aplica a todos los usuarios"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["proteccion-activar-desactivar-serial"],
    "destacado": false
  },

  {
    "id": "proteccion-activar-desactivar-serial",
    "titulo": "Cómo activar o desactivar un serial del sistema",
    "modulo": "proteccion",
    "subseccion": "periodicidad-seriales",
    "subseccion_titulo": "Periodicidad y seriales",
    "duracion_min": 3,
    "nivel": "avanzado",
    "rol": ["administrador_ti"],
    "descripcion": "Explica cómo gestionar los seriales de licencia del sistema, activando o desactivando seriales según los módulos contratados o los cambios en la configuración institucional.",
    "puntos_clave": [
      "Ir a Protección → Seriales del sistema",
      "Identificar el serial a gestionar por módulo o función",
      "Activar o desactivar el serial según corresponda",
      "Verificar que el cambio se refleja en los permisos del sistema"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["proteccion-configurar-reinicio-contrasenas"],
    "destacado": false
  },

  /* ── LOG TRANSACCIONAL ──────────────────────────────────── */

  {
    "id": "proteccion-consultar-log-transaccional",
    "titulo": "Cómo consultar el log transaccional de un usuario",
    "modulo": "proteccion",
    "subseccion": "log-transaccional",
    "subseccion_titulo": "Log transaccional",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["administrador_ti"],
    "descripcion": "Muestra cómo acceder al registro de acciones de un usuario específico, consultando qué operaciones realizó, en qué módulos y en qué fechas.",
    "puntos_clave": [
      "Ir a Protección → Log transaccional",
      "Buscar el usuario por nombre o documento",
      "Seleccionar el rango de fechas y filtrar las acciones",
      "Revisar el detalle de cada transacción registrada"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["proteccion-revisar-detalle-cambio"],
    "destacado": false
  },

  {
    "id": "proteccion-revisar-detalle-cambio",
    "titulo": "Cómo revisar el detalle de un cambio en un módulo sensible",
    "modulo": "proteccion",
    "subseccion": "log-transaccional",
    "subseccion_titulo": "Log transaccional",
    "duracion_min": 3,
    "nivel": "intermedio",
    "rol": ["administrador_ti"],
    "descripcion": "Explica cómo inspeccionar el registro detallado de un cambio específico realizado en módulos sensibles (finanzas, notas, matrículas), viendo el valor anterior y el nuevo.",
    "puntos_clave": [
      "Localizar la transacción en el log por módulo y fecha",
      "Abrir el detalle de la transacción",
      "Verificar el valor anterior y el valor nuevo del campo modificado",
      "Identificar el usuario responsable del cambio"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["proteccion-consultar-log-transaccional"],
    "destacado": false
  },

  /* ── AUDITORÍA ──────────────────────────────────────────── */

  {
    "id": "proteccion-verificar-permisos-modulo",
    "titulo": "Cómo verificar los permisos de un usuario por módulo",
    "modulo": "proteccion",
    "subseccion": "auditoria",
    "subseccion_titulo": "Auditoría",
    "duracion_min": 3,
    "nivel": "basico",
    "rol": ["administrador_ti"],
    "descripcion": "Muestra cómo consultar la matriz de permisos de un usuario, visualizando qué acciones tiene habilitadas en cada módulo del sistema para verificar que su configuración es la correcta.",
    "puntos_clave": [
      "Ir al perfil del usuario en Protección",
      "Acceder a la vista de permisos por módulo",
      "Revisar cada módulo y las acciones habilitadas",
      "Ajustar si se detectan permisos incorrectos"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["proteccion-definir-nivel-acceso"],
    "destacado": false
  }

];
