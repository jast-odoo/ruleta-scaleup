/**
 * ESTADO GLOBAL Y DATOS
 * Organizado de forma modular simulando las propiedades reactivas de OWL.
 */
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
    {
      title: "Crea tu primer producto",
      description:
        "El catálogo es el corazón de tu negocio. Registrar un producto te permite empezar a vender de inmediato.",
      hint: "💡 Pista: Ve a Ventas > Productos > Productos y haz clic en 'Nuevo'. Escribe el nombre de lo que quieras vender.",
    },
    {
      title: "Configura un proveedor",
      description:
        "Establecer quién te surte la mercancía ayuda a automatizar tus reabastecimientos y controlar costos.",
      hint: "💡 Pista: En la aplicación de Compra, ve a Órdenes > Proveedores y crea uno nuevo fácilmente.",
    },
    {
      title: "Compra un producto",
      description:
        "Simula el proceso de abastecimiento confirmando una orden de compra para tu inventario.",
      hint: "💡 Pista: Crea una Solicitud de Presupuesto en Compra y haz clic en el botón 'Confirmar Orden'.",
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
      title: "Crea un nuevo Punto de Venta",
      description:
        "Odoo permite gestionar múltiples sucursales. Configura una nueva caja para una nueva tienda.",
      hint: "💡 Pista: Ve al tablero principal del Punto de Venta y haz clic en los tres puntos de un PdV existente para 'Configurar' o crea uno nuevo.",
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
  ],
  "Vende en línea": [
    {
      title: "Crea un nuevo sitio web con IA",
      description:
        "Usa el poder de la Inteligencia Artificial para generar una página web completa en segundos.",
      hint: "💡 Pista: Al iniciar el configurador de Sitio Web, selecciona 'IA' y describe brevemente tu negocio.",
    },
    {
      title: "Activa el proveedor de pago 'Demostración'",
      description:
        "Permite que tus clientes simulen pagos en tu tienda para probar la experiencia de usuario.",
      hint: "💡 Pista: Ve a Sitio Web > Configuración > Proveedores de Pago y activa el método llamado 'Test'.",
    },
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
      title: "Cambia el tema de tu Web",
      description:
        "Ajusta los colores y tipografías de todo tu sitio con un solo clic para modernizar tu marca.",
      hint: "💡 Pista: En el editor de Sitio Web, ve a la pestaña 'Tema' a la derecha y selecciona una nueva paleta.",
    },
  ],
  "Vende servicios": [
    {
      title: "Crea un producto de Servicio",
      description:
        "Odoo no solo vende cosas físicas, también gestiona tu tiempo y talento.",
      hint: "💡 Pista: En Ventas > Productos, crea uno nuevo y asegúrate de marcarlo como tipo 'Servicio'.",
    },
    {
      title: "Crea un Proyecto nuevo",
      description:
        "Organiza el trabajo de tu equipo por proyectos para tener una visión clara de los objetivos.",
      hint: "💡 Pista: Ve a la app Proyectos y haz clic en 'Crear'. Ponle un nombre como 'Campaña de Marketing'.",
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
        "Gestiona visualmente el progreso de tus proyectos arrastrando tarjetas entre etapas.",
      hint: "💡 Pista: Entra a Proyectos, abre uno y arrastra una tarea de la columna 'Nuevo' a 'En Progreso'.",
    },
  ],
  Manufactura: [
    {
      title: "Crea una receta de fabricación",
      description:
        "Define los componentes necesarios para crear un producto terminado (Lista de Materiales).",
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
    {
      title: "Imprime una Orden de Producción",
      description:
        "Genera el documento en PDF con las instrucciones exactas para los operarios del taller.",
      hint: "💡 Pista: En una Orden de Producción, haz clic en el icono de engranaje o 'Imprimir' y selecciona la orden.",
    },
  ],
  "Usa códigos de barras": [
    {
      title: "Crea un nuevo almacén",
      description:
        "Si tu negocio crece, Odoo te permite gestionar múltiples bodegas o almacenes físicos.",
      hint: "💡 Pista: Ve a Inventario > Configuración > Almacenes y crea uno nuevo con un nombre y código corto.",
    },
    {
      title: "Asigna un código de barras",
      description:
        "Identifica tus productos de forma única para agilizar los movimientos de almacén.",
      hint: "💡 Pista: Abre la ficha de un producto y en la pestaña principal llena el campo 'Código de Barras'.",
    },
    {
      title: "Realiza un ajuste de stock",
      description:
        "Corrige las cantidades de tus productos para que el sistema coincida con la realidad física.",
      hint: "💡 Pista: Ve a Inventario > Operaciones > Ajustes de Inventario y cambia la cantidad de un producto.",
    },
    {
      title: "Imprime una etiqueta de producto",
      description:
        "Prepara tus artículos para ser escaneados rápidamente con un lector láser en tu tienda.",
      hint: "💡 Pista: En la vista de formulario de un producto, haz clic en 'Imprimir' y selecciona 'Etiquetas'.",
    },
  ],
  "Gestiona a tu equipo": [
    {
      title: "Registra un nuevo empleado",
      description:
        "Digitaliza la información de tu equipo para una mejor gestión de talento y comunicación.",
      hint: "💡 Pista: Entra a la app Empleados, haz clic en 'Crear' y llena el nombre y cargo de tu nuevo colaborador.",
    },
    {
      title: "Publica una vacante de trabajo",
      description:
        "Atrae talento nuevo creando puestos disponibles en tu empresa de forma pública.",
      hint: "💡 Pista: Ve a Reclutamiento, crea un nuevo puesto y asegúrate de que esté en estado 'Publicado'.",
    },
    {
      title: "Solicita una ausencia",
      description:
        "Gestiona tus vacaciones de forma digital y sin papeleo innecesario.",
      hint: "💡 Pista: Entra a la app Ausencias y selecciona los días en el calendario para enviar tu solicitud.",
    },
    {
      title: "Visualiza el organigrama",
      description:
        "Entiende la jerarquía de tu empresa y sus departamentos de un solo vistazo.",
      hint: "💡 Pista: En la aplicación Empleados, usa la vista superior de 'Organigrama' para ver las relaciones de mando.",
    },
  ],
  "Digitaliza tu contabilidad": [
    {
      title: "Registra un depósito bancario",
      description:
        "Mantén tu contabilidad al día registrando la entrada de dinero en tus cuentas bancarias.",
      hint: "💡 Pista: Ve a Contabilidad > Tablero y busca la caja de 'Banco'. Haz clic en 'Nuevo' para registrar un flujo de entrada.",
    },
    {
      title: "Crea una factura de cliente",
      description:
        "Formaliza tus ingresos cumpliendo con todos los requisitos fiscales y contables.",
      hint: "💡 Pista: Ve a Contabilidad > Clientes > Facturas y haz clic en 'Nuevo'. Valídala para que sea oficial.",
    },
    {
      title: "Crea una factura de Proveedor",
      description:
        "Lleva un control estricto de tus deudas registrando los comprobantes de tus compras.",
      hint: "💡 Pista: Ve a Contabilidad > Proveedores > Facturas y haz clic en 'Nuevo'.",
    },
    {
      title: "Revisa tus Pérdidas y Ganancias",
      description:
        "Conoce la salud financiera de tu negocio en tiempo real con reportes automatizados.",
      hint: "💡 Pista: Ve a Contabilidad > Informes > Pérdidas y Ganancias para ver el resumen automático.",
    },
  ],
  "Cierra tratos": [
    {
      title: "Crea una oportunidad de negocio",
      description:
        "No pierdas a ningún cliente potencial. Registra cada trato en tu embudo de ventas.",
      hint: "💡 Pista: En la app CRM, haz clic en 'Nuevo' en la primera columna y define el valor del trato.",
    },
    {
      title: "Prioriza tus ventas con estrellas",
      description:
        "Enfoca tu energía en los negocios que realmente importan marcando su prioridad visualmente.",
      hint: "💡 Pista: Haz clic en las estrellas de una tarjeta en el CRM para destacar su importancia.",
    },
    {
      title: "Agenda una actividad de seguimiento",
      description:
        "El éxito del CRM es la constancia. Nunca olvides llamar a un cliente importante.",
      hint: "💡 Pista: En una oportunidad del CRM, haz clic en 'Planificar actividad' y selecciona 'Llamada'.",
    },
    {
      title: "Marca una razón de pérdida",
      description:
        "Aprende de los tratos no cerrados para mejorar tu estrategia comercial a futuro.",
      hint: "💡 Pista: Abre una oportunidad en el CRM, haz clic en el botón gris 'Perdido' y elige la razón.",
    },
  ],
  "Crea tu propia aplicación": [
    {
      title: "Agrega un campo personalizado",
      description:
        "Usa Odoo Studio para añadir información única que tu negocio necesita en cualquier pantalla.",
      hint: "💡 Pista: Haz clic en el icono de la llave inglesa (Studio), selecciona un formulario y arrastra un campo de 'Texto'.",
    },
    {
      title: "Añade una casilla de verificación",
      description:
        "Crea campos lógicos para segmentar a tus clientes (ej. Cliente VIP o Suscrito).",
      hint: "💡 Pista: En Studio, arrastra el componente 'Casilla de verificación' y cámbiale el nombre.",
    },
    {
      title: "Crea una aplicación desde cero",
      description:
        "Si Odoo no tiene lo que necesitas, ¡constrúyelo tú mismo en segundos con Studio!",
      hint: "💡 Pista: En el menú principal, haz clic en el icono de Studio y selecciona 'Nueva Aplicación'.",
    },
  ],
};
