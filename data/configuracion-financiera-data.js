/* ============================================================
   data/configuracion-financiera-data.js — Videos del módulo Configuración financiera
   ============================================================ */

window.SP_VIDEOS = [

  /* ── CONFIGURACIÓN DE PAGOS Y TARIFAS ──────────────────── */

  {
    "id": "confin-fechas-pago",
    "titulo": "Cómo configurar las fechas de pago del año",
    "modulo": "configuracion-financiera",
    "subseccion": "pagos-tarifas",
    "subseccion_titulo": "Configuración de pagos y tarifas",
    "duracion_min": 5,
    "nivel": "intermedio",
    "rol": ["coordinador_financiero"],
    "descripcion": "Explica cómo definir las fechas límite de pago para cada período del año, configurar los días de gracia antes de aplicar intereses, y asegurarse de que el calendario financiero esté alineado con el calendario académico.",
    "puntos_clave": [
      "Acceder a la configuración financiera del año en curso",
      "Definir fechas límite de pago por período",
      "Configurar días de gracia antes de aplicar intereses",
      "Guardar y verificar que el calendario quedó correcto"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-tarifas-automaticas", "confin-intereses-mora"],
    "destacado": true
  },

  {
    "id": "confin-tarifas-automaticas",
    "titulo": "Cómo configurar tarifas automáticas",
    "modulo": "configuracion-financiera",
    "subseccion": "pagos-tarifas",
    "subseccion_titulo": "Configuración de pagos y tarifas",
    "duracion_min": 6,
    "nivel": "intermedio",
    "rol": ["coordinador_financiero"],
    "descripcion": "Muestra cómo crear y asignar tarifas automáticas por grado o grupo, incluyendo pensión, servicios adicionales y otros conceptos de cobro recurrente que el sistema aplicará al inicio de cada período.",
    "puntos_clave": [
      "Ir a la sección de tarifas en la configuración financiera",
      "Crear conceptos de cobro y asignar valor por grado",
      "Definir la periodicidad de aplicación (mensual, bimestral, etc.)",
      "Verificar que las tarifas quedan asociadas a los grupos correctos"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-fechas-pago", "confin-intereses-mora"],
    "destacado": false
  },

  {
    "id": "confin-intereses-mora",
    "titulo": "Cómo configurar intereses por mora",
    "modulo": "configuracion-financiera",
    "subseccion": "pagos-tarifas",
    "subseccion_titulo": "Configuración de pagos y tarifas",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["coordinador_financiero"],
    "descripcion": "Explica cómo establecer el porcentaje o valor fijo de interés que el sistema aplicará automáticamente cuando un pago supera la fecha límite configurada, diferenciando por concepto de cobro si es necesario.",
    "puntos_clave": [
      "Acceder a la configuración de intereses en el módulo financiero",
      "Definir tipo de interés: porcentaje o valor fijo",
      "Asociar el interés a los conceptos de cobro correspondientes",
      "Verificar con un caso de prueba antes de activar"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-fechas-pago", "confin-tarifas-automaticas"],
    "destacado": false
  },

  /* ── DESCUENTOS Y CENTROS DE COSTOS ────────────────────── */

  {
    "id": "confin-descuentos-becas",
    "titulo": "Cómo configurar tipos de descuentos y becas",
    "modulo": "configuracion-financiera",
    "subseccion": "descuentos-costos",
    "subseccion_titulo": "Descuentos y centros de costos",
    "duracion_min": 6,
    "nivel": "intermedio",
    "rol": ["coordinador_financiero"],
    "descripcion": "Muestra cómo crear los tipos de descuento disponibles en el sistema (hermanos, beca, convenio, etc.), definir si aplican sobre un porcentaje o un valor fijo, y asociarlos a los conceptos de cobro correspondientes.",
    "puntos_clave": [
      "Ir a la configuración de descuentos en el módulo financiero",
      "Crear cada tipo de descuento con su nombre y modalidad",
      "Definir el porcentaje o valor del descuento",
      "Asociar el descuento a los conceptos de cobro aplicables"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-centros-costos"],
    "destacado": false
  },

  {
    "id": "confin-centros-costos",
    "titulo": "Cómo configurar un centro de costos",
    "modulo": "configuracion-financiera",
    "subseccion": "descuentos-costos",
    "subseccion_titulo": "Descuentos y centros de costos",
    "duracion_min": 5,
    "nivel": "avanzado",
    "rol": ["coordinador_financiero"],
    "descripcion": "Explica cómo crear y configurar los centros de costo que agrupan los ingresos y egresos del colegio para efectos contables y de exportación, asociándolos a los servicios económicos del año.",
    "puntos_clave": [
      "Acceder a la sección de centros de costos en la configuración financiera",
      "Crear cada centro de costo con su código y nombre",
      "Asociar el centro de costo a los conceptos de cobro del año",
      "Verificar que la estructura quede alineada con el plan contable"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-descuentos-becas", "confin-exportador-contable"],
    "destacado": false
  },

  /* ── FACTURACIÓN ELECTRÓNICA ────────────────────────────── */

  {
    "id": "confin-integracion-facturacion",
    "titulo": "Cómo integrar el portal de facturación electrónica",
    "modulo": "configuracion-financiera",
    "subseccion": "facturacion-electronica",
    "subseccion_titulo": "Facturación electrónica",
    "duracion_min": 8,
    "nivel": "avanzado",
    "rol": ["coordinador_financiero"],
    "descripcion": "Muestra el proceso completo para conectar SchoolPack con el proveedor de facturación electrónica habilitado, incluyendo la configuración de credenciales, prefijos de numeración y el ambiente de prueba antes de activar en producción.",
    "puntos_clave": [
      "Acceder a la configuración de facturación electrónica en SchoolPack",
      "Ingresar las credenciales del proveedor habilitado (NIT, token, ambiente)",
      "Configurar el prefijo y la resolución de numeración de la DIAN",
      "Hacer una prueba de facturación en ambiente de desarrollo",
      "Activar el ambiente de producción una vez verificado"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-generar-factura"],
    "destacado": false
  },

  {
    "id": "confin-generar-factura",
    "titulo": "Cómo generar una factura electrónica desde el sistema",
    "modulo": "configuracion-financiera",
    "subseccion": "facturacion-electronica",
    "subseccion_titulo": "Facturación electrónica",
    "duracion_min": 5,
    "nivel": "intermedio",
    "rol": ["coordinador_financiero"],
    "descripcion": "Explica cómo generar y enviar una factura electrónica desde SchoolPack una vez que la integración está activa, incluyendo la selección del concepto, la validación ante la DIAN y el envío al correo del padre de familia.",
    "puntos_clave": [
      "Seleccionar el pago o concepto a facturar",
      "Verificar los datos del receptor (nombre, NIT o cédula, correo)",
      "Generar la factura y esperar la validación de la DIAN",
      "Confirmar el envío automático al correo del padre"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-integracion-facturacion"],
    "destacado": false
  },

  /* ── INTERFACES BANCARIA Y CONTABLE ─────────────────────── */

  {
    "id": "confin-interfaz-bancaria",
    "titulo": "Cómo configurar la interfaz bancaria (Bank Agent) para recaudo",
    "modulo": "configuracion-financiera",
    "subseccion": "interfaces",
    "subseccion_titulo": "Interfaces bancaria y contable",
    "duracion_min": 8,
    "nivel": "avanzado",
    "rol": ["coordinador_financiero"],
    "descripcion": "Muestra cómo configurar la integración con el banco recaudador para que los pagos realizados en entidades bancarias se reflejen automáticamente en el estado de cuenta de cada familia en SchoolPack.",
    "puntos_clave": [
      "Acceder a la configuración de la interfaz bancaria en SchoolPack",
      "Ingresar los parámetros del convenio bancario (banco, convenio, cuenta)",
      "Definir el formato del archivo de conciliación esperado",
      "Hacer una prueba con un archivo de conciliación de muestra"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-conciliacion-bancaria", "confin-exportador-contable"],
    "destacado": false
  },

  {
    "id": "confin-conciliacion-bancaria",
    "titulo": "Cómo importar un archivo de conciliación bancaria",
    "modulo": "configuracion-financiera",
    "subseccion": "interfaces",
    "subseccion_titulo": "Interfaces bancaria y contable",
    "duracion_min": 5,
    "nivel": "intermedio",
    "rol": ["coordinador_financiero"],
    "descripcion": "Explica cómo cargar el archivo de pagos entregado por el banco y cómo el sistema lo procesa para registrar automáticamente los abonos en las cuentas de los estudiantes correspondientes.",
    "puntos_clave": [
      "Descargar el archivo de conciliación desde el portal del banco",
      "Ir a Herramientas → Importar archivos bancarios en SchoolPack",
      "Cargar el archivo y revisar el resumen de pagos reconocidos",
      "Confirmar la importación y verificar en los estados de cuenta"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-interfaz-bancaria"],
    "destacado": false
  },

  {
    "id": "confin-exportador-contable",
    "titulo": "Cómo configurar el exportador a la interfaz contable",
    "modulo": "configuracion-financiera",
    "subseccion": "interfaces",
    "subseccion_titulo": "Interfaces bancaria y contable",
    "duracion_min": 7,
    "nivel": "avanzado",
    "rol": ["coordinador_financiero"],
    "descripcion": "Muestra cómo configurar el módulo de exportación contable para que los movimientos financieros registrados en SchoolPack puedan transferirse al software de contabilidad en uso, con el mapeo correcto de cuentas y centros de costo.",
    "puntos_clave": [
      "Acceder a la configuración del exportador contable",
      "Mapear cada concepto de cobro a su cuenta contable correspondiente",
      "Definir el formato de exportación compatible con el software contable",
      "Hacer una exportación de prueba y validar con el área contable"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-centros-costos", "confin-estadisticas-cobros"],
    "destacado": false
  },

  {
    "id": "confin-estadisticas-cobros",
    "titulo": "Cómo consultar estadísticas de cobros contra pagos",
    "modulo": "configuracion-financiera",
    "subseccion": "interfaces",
    "subseccion_titulo": "Interfaces bancaria y contable",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["coordinador_financiero"],
    "descripcion": "Explica cómo acceder al panel de estadísticas financieras para comparar los cobros generados contra los pagos recibidos, identificar saldos pendientes por grado o período, y exportar la información para seguimiento de cartera.",
    "puntos_clave": [
      "Ir a la sección de estadísticas en el módulo financiero",
      "Seleccionar el período y el tipo de servicio a analizar",
      "Comparar cobros emitidos vs. pagos registrados",
      "Exportar el reporte de cartera para seguimiento"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-recordatorio-cartera"],
    "destacado": false
  },

  {
    "id": "confin-recordatorio-cartera",
    "titulo": "Cómo configurar el mensaje de recordatorio de cartera a los padres",
    "modulo": "configuracion-financiera",
    "subseccion": "interfaces",
    "subseccion_titulo": "Interfaces bancaria y contable",
    "duracion_min": 4,
    "nivel": "intermedio",
    "rol": ["coordinador_financiero"],
    "descripcion": "Muestra cómo redactar y configurar el mensaje automático que el sistema envía a los padres con saldo pendiente, definiendo la frecuencia de envío, el canal (correo o portal) y el contenido del mensaje.",
    "puntos_clave": [
      "Acceder a la configuración de recordatorios de cartera",
      "Redactar el mensaje con variables dinámicas (nombre, saldo, fecha límite)",
      "Definir la frecuencia y el canal de envío",
      "Activar y verificar con un envío de prueba"
    ],
    "youtube_id": "PENDIENTE",
    "relacionados": ["confin-estadisticas-cobros"],
    "destacado": false
  }

];
