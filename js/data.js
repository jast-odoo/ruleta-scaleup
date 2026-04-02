const SECTIONS = [
  {
    id: 0,
    name: "Compra y vende",
    shortName: "Compra/Venta",
    color: "#6E9AB1",
    textColor: "#ffffff",
  },
  {
    id: 1,
    name: "Gestiona una tienda",
    shortName: "Tienda (PdV)",
    color: "#53626F",
    textColor: "#ffffff",
  },
  {
    id: 2,
    name: "Vende en línea",
    shortName: "eCommerce",
    color: "#C97D57",
    textColor: "#ffffff",
  },
  {
    id: 3,
    name: "Vende servicios",
    shortName: "Servicios",
    color: "#5A5A71",
    textColor: "#ffffff",
  },
  {
    id: 4,
    name: "Manufactura",
    shortName: "Manufactura",
    color: "#6EAC85",
    textColor: "#ffffff",
  },
  {
    id: 5,
    name: "Usa códigos de barras",
    shortName: "Inventario",
    color: "#343847",
    textColor: "#ffffff",
  },
  {
    id: 6,
    name: "Gestiona a tu equipo",
    shortName: "RRHH",
    color: "#35656A",
    textColor: "#ffffff",
  },
  {
    id: 7,
    name: "Digitaliza tu contabilidad",
    shortName: "Contabilidad",
    color: "#876280",
    textColor: "#ffffff",
  },
  {
    id: 8,
    name: "Cierra tratos",
    shortName: "CRM",
    color: "#2F2F2E",
    textColor: "#ffffff",
  },
  {
    id: 9,
    name: "Crea tu propia aplicación",
    shortName: "Odoo Studio",
    color: "#904F5C",
    textColor: "#ffffff",
  },
];

// Retos definitivos estructurados listos para ser consumidos por la UI
const CHALLENGES = {
  "Compra y vende": [
    // Corregido: 'vende' en minúscula
    {
      title: "Crea tu primer producto",
      description:
        "El catálogo es el corazón de tu negocio. Registrar un producto te permite empezar a vender de inmediato.",
      hint: "💡 Pista: Ve a Ventas > Productos > Productos y haz clic en 'Nuevo'. Escribe el nombre de lo que quieras vender.",
    },
    {
      title: "Registra una Solicitud de Presupuesto",
      description:
        "Pedir precios a tus proveedores es vital para controlar tus costos antes de comprar.",
      hint: "💡 Pista: Entra a Compra > Solicitud de Presupuesto > Nuevo. Selecciona un proveedor y añade un producto.",
    },
    {
      title: "Confirma una Orden de Compra",
      description:
        "Convierte una simple solicitud en un compromiso formal de compra con un solo clic.",
      hint: "💡 Pista: Abre una Solicitud de Presupuesto en estado 'Borrador' y haz clic en el botón 'Confirmar Orden'.",
    },
    {
      title: "Crea una Cotización profesional",
      description:
        "Envía propuestas elegantes que tus clientes puedan aceptar de inmediato.",
      hint: "💡 Pista: Ve a Ventas > Nuevo. Elige un cliente, añade productos y mira cómo se calcula todo automáticamente.",
    },
    {
      title: "Envía un presupuesto por correo",
      description:
        "La rapidez en el envío de propuestas aumenta las probabilidades de cerrar una venta.",
      hint: "💡 Pista: En un presupuesto de Ventas, haz clic en 'Enviar por correo electrónico' y presiona 'Enviar'.",
    },
  ],
  "Gestiona una tienda": [
    // Corregido: 'tienda' en minúscula
    {
      title: "Abre el Punto de Venta",
      description:
        "Inicia tu jornada de ventas físicas con una interfaz rápida e intuitiva.",
      hint: "💡 Pista: Ve a la app Punto de Venta (POS) y haz clic en el botón 'Nueva Sesión'.",
    },
    {
      title: "Vende varios artículos",
      description:
        "Simula una compra real añadiendo múltiples productos al ticket de venta.",
      hint: "💡 Pista: En la pantalla del POS, haz clic sobre 3 productos distintos para ver cómo se suman al carrito.",
    },
    {
      title: "Aplica un descuento al instante",
      description:
        "Fideliza a tus clientes aplicando rebajas directamente desde la caja.",
      hint: "💡 Pista: Selecciona un producto en el ticket del POS, pulsa el botón 'Descuento' y digita el porcentaje.",
    },
    {
      title: "Cobra una venta en efectivo",
      description:
        "Finaliza el proceso de venta y emite el comprobante de pago.",
      hint: "💡 Pista: Pulsa 'Pago', selecciona 'Efectivo' y haz clic en el botón verde de 'Validar'.",
    },
    {
      title: "Registra un cliente nuevo en caja",
      description:
        "Captura los datos de tus clientes mientras realizas la venta para tu base de datos.",
      hint: "💡 Pista: En el POS, haz clic en el icono de 'Cliente', luego en 'Crear' y llena su nombre.",
    },
  ],
  "Vende en línea": [
    // Corregido: 'línea' en minúscula
    {
      title: "Publica un producto en la Web",
      description:
        "Convierte tu inventario en una tienda abierta al mundo las 24 horas.",
      hint: "💡 Pista: En el backend de Sitio Web, abre un producto y cambia el interruptor de 'No Publicado' a 'Publicado'.",
    },
    {
      title: "Personaliza tu página con un Banner",
      description:
        "Usa el editor visual para que tu sitio web luzca profesional sin saber programar.",
      hint: "💡 Pista: Ve a Sitio Web, haz clic en 'Editar', arrastra el bloque 'Banner' y suéltalo en la página.",
    },
    {
      title: "Añade una galería de fotos",
      description:
        "Los clientes compran con la vista. Mejora tus productos con múltiples imágenes.",
      hint: "💡 Pista: En la ficha de producto del Sitio Web, usa la pestaña 'Ventas' para cargar fotos adicionales.",
    },
    {
      title: "Crea una categoría de eCommerce",
      description:
        "Organiza tus productos para que tus clientes encuentren lo que buscan fácilmente.",
      hint: "💡 Pista: Ve a Sitio Web > Configuración > Categorías de eCommerce y crea una nueva como 'Ofertas'.",
    },
  ],
  "Vende servicios": [
    // Corregido: 'servicios' en minúscula
    {
      title: "Crea un producto de Servicio",
      description:
        "Odoo no solo vende cosas físicas, también gestiona tu tiempo y talento.",
      hint: "💡 Pista: En Ventas > Productos, crea uno nuevo y asegúrate de marcarlo como tipo 'Servicio'.",
    },
    {
      title: "Registra horas de trabajo",
      description:
        "Lleva un control exacto del tiempo invertido en cada cliente para asegurar la rentabilidad.",
      hint: "💡 Pista: Ve a la app Hojas de Horas, selecciona un proyecto y añade una línea con el tiempo trabajado.",
    },
    {
      title: "Mueve tareas en el Kanban",
      description:
        "Gestiona visualmente el progreso de tus proyectos arrastrando tarjetas.",
      hint: "💡 Pista: Entra a Proyectos, abre uno y arrastra una tarea de la columna 'Nuevo' a 'En Progreso'.",
    },
    {
      title: "Factura por horas trabajadas",
      description:
        "Automatiza tu cobranza basándote en el esfuerzo real reportado por tu equipo.",
      hint: "💡 Pista: Desde la Orden de Venta de servicios, haz clic en 'Crear Factura' tras registrar las horas.",
    },
  ],
  Manufactura: [
    {
      title: "Crea una receta de fabricación",
      description:
        "Define los componentes necesarios para crear un producto terminado.",
      hint: "💡 Pista: Ve a Fabricación > Productos > Listas de Materiales y crea una nueva añadiendo componentes.",
    },
    {
      title: "Lanza una Orden de Producción",
      description:
        "Inicia el proceso de transformación de materia prima en producto final.",
      hint: "💡 Pista: Entra a Fabricación > Operaciones > Órdenes de Producción y haz clic en 'Nuevo'.",
    },
    {
      title: "Valida una fabricación terminada",
      description:
        "Consume los materiales y da entrada al nuevo producto en tu stock.",
      hint: "💡 Pista: En una Orden de Producción, haz clic en 'Confirmar' y luego en 'Marcar como Hecho'.",
    },
  ],
  "Usa códigos de barras": [
    // Corregido: Era "Inventario"
    {
      title: "Asigna un código de barras",
      description:
        "Identifica tus productos de forma única para agilizar los movimientos de almacén.",
      hint: "💡 Pista: Abre la ficha de un producto y en la pestaña principal llena el campo 'Código de Barras'.",
    },
    {
      title: "Imprime una etiqueta de producto",
      description:
        "Prepara tus artículos para ser escaneados en el almacén o en el POS.",
      hint: "💡 Pista: En la vista de formulario del producto, haz clic en el botón 'Imprimir' y selecciona 'Etiquetas'.",
    },
    {
      title: "Realiza un ajuste de stock",
      description:
        "Corrige las cantidades de tus productos para que el sistema coincida con la realidad.",
      hint: "💡 Pista: Ve a Inventario > Operaciones > Ajustes de Inventario y cambia la cantidad de un producto.",
    },
  ],
  "Gestiona a tu equipo": [
    // Corregido: Era "RRHH"
    {
      title: "Crea un perfil de Empleado",
      description:
        "Digitaliza la información de tu equipo para una mejor gestión de talento.",
      hint: "💡 Pista: Entra a la app Empleados, haz clic en 'Crear' y llena el nombre de tu nuevo colaborador.",
    },
    {
      title: "Publica una vacante de trabajo",
      description:
        "Atrae talento nuevo creando puestos disponibles en tu empresa.",
      hint: "💡 Pista: Ve a Reclutamiento, crea un nuevo puesto y asegúrate de que esté en estado 'Publicado'.",
    },
    {
      title: "Solicita una ausencia",
      description: "Gestiona tus vacaciones de forma digital y sin papeleo.",
      hint: "💡 Pista: Entra a la app Ausencias y selecciona los días en el calendario para enviar tu solicitud.",
    },
    {
      title: "Visualiza el organigrama",
      description: "Entiende la jerarquía de tu empresa de un solo vistazo.",
      hint: "💡 Pista: En la aplicación Empleados, usa la vista de 'Organigrama' para ver las relaciones de mando.",
    },
  ],
  "Digitaliza tu contabilidad": [
    // Corregido: 'contabilidad' en minúscula
    {
      title: "Crea una factura de cliente",
      description:
        "Formaliza tus ingresos cumpliendo con todos los requisitos contables.",
      hint: "💡 Pista: Ve a Contabilidad > Clientes > Facturas y haz clic en 'Nuevo'. Valídala para que sea oficial.",
    },
    {
      title: "Registra un pago recibido",
      description:
        "Marca tus facturas como pagadas para mantener tu flujo de caja al día.",
      hint: "💡 Pista: En una factura validada, haz clic en el botón azul de 'Registrar Pago'.",
    },
    {
      title: "Revisa tus Pérdidas y Ganancias",
      description: "Conoce la salud financiera de tu negocio en tiempo real.",
      hint: "💡 Pista: Ve a Contabilidad > Informes > Pérdidas y Ganancias para ver el resumen automático.",
    },
  ],
  "Cierra tratos": [
    // Corregido: Era "Cierra Tratos (CRM)"
    {
      title: "Crea una oportunidad de negocio",
      description:
        "No pierdas a ningún cliente potencial. Registra cada trato en tu embudo de ventas.",
      hint: "💡 Pista: En la app CRM, haz clic en 'Nuevo' en la primera columna y define el valor del trato.",
    },
    {
      title: "Prioriza tus ventas con estrellas",
      description: "Enfoca tu energía en los negocios que realmente importan.",
      hint: "💡 Pista: Haz clic en las estrellas de una tarjeta en el CRM para marcar su nivel de importancia.",
    },
    {
      title: "Agenda una actividad de seguimiento",
      description:
        "El éxito del CRM es la constancia. Nunca olvides llamar a un cliente.",
      hint: "💡 Pista: En una oportunidad del CRM, haz clic en 'Planificar actividad' y selecciona 'Llamada'.",
    },
  ],
  "Crea tu propia aplicación": [
    // Corregido: Era "Crea tu propia App (Studio)"
    {
      title: "Abre el editor de Studio",
      description:
        "Toma el control total del sistema y personaliza cualquier pantalla.",
      hint: "💡 Pista: Haz clic en el icono de la llave inglesa arriba a la derecha para entrar al modo edición.",
    },
    {
      title: "Agrega un campo de texto",
      description:
        "Añade información personalizada que sea relevante para tu industria específica.",
      hint: "💡 Pista: En Studio, arrastra el componente 'Texto' desde la izquierda hacia el formulario de cliente.",
    },
    {
      title: "Crea una aplicación desde cero",
      description:
        "Si Odoo no tiene lo que necesitas, ¡constrúyelo tú mismo en segundos!",
      hint: "💡 Pista: En el menú principal, haz clic en Studio y selecciona 'Nueva Aplicación'.",
    },
  ],
};
