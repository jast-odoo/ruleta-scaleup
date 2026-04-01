const SECTIONS = [
  // Secciones actualizadas con los colores específicos del nuevo JSON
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
      title: "Crea un producto",
      description:
        "Registra un artículo físico en el sistema para poder comprarlo a proveedores y venderlo a clientes.",
      hint: "💡 Pista: Ve a la app de Compras o Ventas > Productos > Crear. Asegúrate de marcar el tipo como 'Almacenable'.",
    },
    {
      title: "Asigna un proveedor",
      description:
        "Define a quién le compras un producto y a qué precio para agilizar futuras órdenes automáticas.",
      hint: "💡 Pista: Abre un producto, ve a la pestaña 'Compra' y añade una línea con el proveedor y el precio.",
    },
    {
      title: "Crea una Solicitud (SdP)",
      description:
        "Pide una cotización a tu proveedor para abastecer tu inventario antes de confirmar la compra.",
      hint: "💡 Pista: Ve a Compras > Crear. Selecciona un proveedor y añade al menos un producto a la lista.",
    },
    {
      title: "Confirma una Compra",
      description:
        "Transforma una solicitud de presupuesto en una orden de compra oficial y vinculante.",
      hint: "💡 Pista: Crea una nueva Solicitud de Presupuesto en la app de Compras y haz clic en el botón 'Confirmar orden'.",
    },
    {
      title: "Recibe mercancía",
      description:
        "Registra la entrada física de los productos comprados para que tu inventario aumente.",
      hint: "💡 Pista: Crea y confirma una Orden de Compra. Luego haz clic en el botón 'Recibir Productos' y en 'Validar'.",
    },
    {
      title: "Crea una Cotización",
      description:
        "Ofrece un precio oficial a un cliente potencial por tus productos enviándole un presupuesto.",
      hint: "💡 Pista: Ve a Ventas > Crear. Selecciona un cliente, añade un producto y guarda el registro.",
    },
    {
      title: "Envía cotización por correo",
      description:
        "Hazle llegar la propuesta al cliente directamente desde el sistema para mantener la trazabilidad.",
      hint: "💡 Pista: Crea un presupuesto en Ventas y haz clic en 'Enviar por correo electrónico'. Usa la plantilla por defecto.",
    },
    {
      title: "Confirma una Venta",
      description:
        "Cierra el trato y convierte el presupuesto en una Orden de Venta en firme.",
      hint: "💡 Pista: Crea un presupuesto de venta y haz clic en el botón 'Confirmar'.",
    },
    {
      title: "Entrega mercancía",
      description:
        "Registra la salida física de los productos vendidos hacia el domicilio del cliente.",
      hint: "💡 Pista: Confirma una Orden de Venta, haz clic en el botón inteligente 'Entrega' (camión) y luego en 'Validar'.",
    },
    {
      title: "Revisa la rentabilidad",
      description:
        "Analiza el margen de ganancia real de una venta específica comparando el costo y el precio.",
      hint: "💡 Pista: Ve a Ventas > Configuración > Ajustes y activa 'Márgenes'. Luego, crea una orden y revisa el margen en los totales.",
    },
  ],
  "Gestiona una tienda": [
    {
      title: "Abre el Punto de Venta",
      description:
        "Inicia tu turno en la caja para comenzar a cobrar a los clientes físicos en tu tienda.",
      hint: "💡 Pista: Ve a la app Punto de Venta (PdV) y haz clic en 'Nueva Sesión' en tu tienda principal.",
    },
    {
      title: "Vende varios artículos",
      description:
        "Simula que un cliente lleva varios productos a la caja para armar una orden completa.",
      hint: "💡 Pista: Abre una sesión en el PdV y haz clic en 3 o más productos distintos para añadirlos al ticket.",
    },
    {
      title: "Aplica descuento en caja",
      description:
        "Otorga un beneficio especial a la venta actual para fidelizar a un cliente recurrente.",
      hint: "💡 Pista: En el PdV, selecciona un producto del ticket, usa el botón 'Desc' en el teclado virtual y teclea '10'.",
    },
    {
      title: "Cobra en efectivo",
      description:
        "Finaliza la transacción registrando el dinero físico que te entrega el cliente.",
      hint: "💡 Pista: En el PdV, añade un producto, haz clic en 'Pago', selecciona 'Efectivo', ingresa el monto exacto y valida.",
    },
    {
      title: "Registra cliente en caja",
      description:
        "Guarda los datos de un cliente nuevo sin salir de la interfaz rápida de la tienda.",
      hint: "💡 Pista: En la interfaz del PdV, haz clic en el botón 'Cliente' y luego en el icono de Crear (+).",
    },
    {
      title: "Pon una orden en espera",
      description:
        "Atiende a un segundo cliente rápidamente mientras el primero busca su cartera.",
      hint: "💡 Pista: En el PdV, añade un producto a la orden actual. Luego, arriba, haz clic en el icono de Ticket o '+' para crear una nueva orden vacía.",
    },
    {
      title: "Gestiona una devolución",
      description:
        "Registra el retorno de un producto en la tienda y devuelve el dinero al cliente.",
      hint: "💡 Pista: En el PdV, haz clic en 'Reembolso', elige un ticket anterior (o crea uno, págalo y luego reembolsa) y valídalo.",
    },
    {
      title: "Configura hardware de PdV",
      description:
        "Prepara el sistema de caja para interactuar con periféricos, como imprimir tickets físicos.",
      hint: "💡 Pista: Sal de la sesión. Ve a PdV > Configuración > Ajustes y activa la sección 'Impresora de recibos ePoS'.",
    },
    {
      title: "Cierra tu sesión de caja",
      description:
        "Finaliza tu turno y contabiliza que el dinero físico coincida con los registros del sistema.",
      hint: "💡 Pista: En el PdV, haz clic en 'Cerrar' (arriba a la derecha), verifica el control de efectivo y confirma el cierre.",
    },
    {
      title: "Revisa ventas del día",
      description:
        "Analiza cuántas órdenes y cuánto dinero se procesó hoy en la tienda física.",
      hint: "💡 Pista: Fuera de la sesión, ve a la app Punto de Venta > Pedidos > Pedidos, y revisa la lista de tickets generados.",
    },
  ],
  "Vende en línea": [
    {
      title: "Publica en eCommerce",
      description:
        "Haz que un producto interno sea visible, atractivo y comprable para el público en tu sitio web.",
      hint: "💡 Pista: Ve a Sitio Web > eCommerce > Productos, abre uno y cambia el botón rojo 'No publicado' (arriba) a verde.",
    },
    {
      title: "Mejora la galería visual",
      description:
        "Atrae más clientes mostrando el producto desde varios ángulos con múltiples fotos.",
      hint: "💡 Pista: En la ficha de un producto (desde eCommerce), ve a la pestaña 'Ventas' y añade imágenes en 'Imágenes adicionales'.",
    },
    {
      title: "Crea categoría web",
      description:
        "Organiza tu tienda en línea en secciones lógicas para facilitar la navegación del cliente.",
      hint: "💡 Pista: Ve a Sitio Web > eCommerce > Categorías de eCommerce y crea una nueva (ej. Promociones).",
    },
    {
      title: "Diseña con un Banner",
      description:
        "Dale la bienvenida a tus visitantes con un mensaje atractivo en la página principal.",
      hint: "💡 Pista: Ve al frontend del Sitio Web, haz clic en 'Editar' (esquina superior derecha) y arrastra el bloque 'Banner'.",
    },
    {
      title: "Habilita pagos online",
      description:
        "Permite que los clientes concreten la compra pagando mediante transferencia o tarjeta.",
      hint: "💡 Pista: Ve a Sitio Web > Configuración > Proveedores de pago y publica 'Transferencia bancaria'.",
    },
    {
      title: "Simula una compra web",
      description:
        "Verifica que la experiencia del cliente en tu tienda sea impecable, desde el carrito hasta el pago.",
      hint: "💡 Pista: Entra a tu sitio web, añade un producto al carrito y completa todo el flujo de pago ficticio.",
    },
    {
      title: "Lanza un cupón promocional",
      description:
        "Incentiva las ventas en fechas especiales ofreciendo un código de descuento.",
      hint: "💡 Pista: Ve a Sitio Web > eCommerce > Programas de descuento, y crea un programa con un código del 15%.",
    },
    {
      title: "Configura Upselling",
      description:
        "Sugiere proactivamente productos más premium cuando el cliente esté mirando un artículo.",
      hint: "💡 Pista: En la ficha de un producto (pestaña Ventas), añade un artículo más caro en el campo 'Productos alternativos'.",
    },
    {
      title: "Edita el pie de página",
      description:
        "Brinda confianza legal mostrando tus políticas de devolución visibles en toda la web.",
      hint: "💡 Pista: En el Sitio Web, haz clic en 'Editar', desplázate hasta el final (footer) y modifica los textos predeterminados.",
    },
    {
      title: "Rastrea carritos perdidos",
      description:
        "Identifica clientes que no terminaron su compra para intentar recuperarlos con un recordatorio.",
      hint: "💡 Pista: Añade algo al carrito en la web, cierra la sesión. Luego, como admin, ve a Sitio Web > Pedidos > Carritos abandonados.",
    },
  ],
  "Vende servicios": [
    {
      title: "Crea un servicio",
      description:
        "Registra un producto intangible (como consultoría o desarrollo) para poder presupuestarlo.",
      hint: "💡 Pista: Crea un nuevo producto y cambia el 'Tipo de Producto' de Almacenable a 'Servicio'.",
    },
    {
      title: "Automatiza un proyecto",
      description:
        "Configura el sistema para que al vender un servicio, se cree automáticamente el espacio de trabajo.",
      hint: "💡 Pista: En un producto tipo Servicio, busca la pestaña o sección 'Facturación' y selecciona crear una Tarea o Proyecto.",
    },
    {
      title: "Vende horas de trabajo",
      description:
        "Formaliza la venta de tus servicios profesionales pactando una cantidad de horas con el cliente.",
      hint: "💡 Pista: Ve a Ventas, crea un presupuesto agregando tu producto tipo 'Servicio' con cantidad de 10 horas, y confírmalo.",
    },
    {
      title: "Asigna tarea generada",
      description:
        "Delega el trabajo que acabas de vender al experto adecuado de tu equipo.",
      hint: "💡 Pista: Vende un servicio automatizado. En la Orden de Venta, haz clic en el botón 'Tareas', abre la tarea y asigna un usuario.",
    },
    {
      title: "Registra tiempo trabajado",
      description:
        "Documenta el tiempo real invertido para saber cuánto cobrar al cliente o analizar costos.",
      hint: "💡 Pista: En la app Proyectos, abre una tarea y ve a la pestaña 'Registro de horas' (Timesheets) para añadir horas.",
    },
    {
      title: "Avanza una tarea",
      description:
        "Actualiza el progreso visual del trabajo para que todos sepan en qué etapa se encuentra.",
      hint: "💡 Pista: Crea o busca una tarea en Proyectos. En la vista Kanban (columnas), arrástrala de 'Por hacer' a 'En progreso'.",
    },
    {
      title: "Describe tu trabajo",
      description:
        "Mantén un registro detallado de las actividades realizadas para justificar la factura al cliente.",
      hint: "💡 Pista: Al crear una línea en el 'Registro de horas' de una tarea, asegúrate de llenar a conciencia el campo 'Descripción'.",
    },
    {
      title: "Controla horas facturables",
      description:
        "Cruza automáticamente el tiempo que vendiste vs. el que tu equipo realmente trabajó.",
      hint: "💡 Pista: Registra un par de horas en una tarea vinculada a una venta. Luego abre la Orden de Venta y revisa la columna 'Entregado'.",
    },
    {
      title: "Factura trabajo realizado",
      description:
        "Cobra al cliente estrictamente por el tiempo y esfuerzo ya invertido en el proyecto.",
      hint: "💡 Pista: En una Orden de Venta donde ya registraste y verificaste horas entregadas, haz clic en 'Crear Factura'.",
    },
    {
      title: "Cierra un proyecto",
      description:
        "Limpia tu tablero de trabajo marcando que un proyecto ha sido concluido exitosamente.",
      hint: "💡 Pista: En la app de Proyectos, ve a los Ajustes del proyecto o usa la vista de lista para cambiar su etapa a cerrado/finalizado.",
    },
  ],
  Manufactura: [
    {
      title: "Crea producto a fabricar",
      description:
        "Registra en el catálogo el artículo final que vas a producir y almacenar para vender.",
      hint: "💡 Pista: Crea un producto en Manufactura, llámalo 'Mesa' y asegúrate de que el tipo sea 'Almacenable'.",
    },
    {
      title: "Registra materias primas",
      description:
        "Da de alta las piezas sueltas y materiales que se consumirán durante el proceso de producción.",
      hint: "💡 Pista: Crea productos almacenables como 'Tablero de madera' y 'Patas de metal'.",
    },
    {
      title: "Arma tu receta (LdM)",
      description:
        "Dile al sistema exactamente qué y cuántas piezas conforman tu producto final.",
      hint: "💡 Pista: Ve a Manufactura > Productos > Listas de Materiales. Crea una para la 'Mesa' añadiendo las piezas como componentes.",
    },
    {
      title: "Inicia una fabricación",
      description:
        "Genera una orden de trabajo para que el taller comience a ensamblar un lote de productos.",
      hint: "💡 Pista: Ve a Manufactura > Operaciones > Órdenes de Producción y crea una nueva seleccionando tu producto final.",
    },
    {
      title: "Revisa stock para fabricar",
      description:
        "Asegúrate de tener suficientes materiales en el almacén antes de enviar la orden al taller.",
      hint: "💡 Pista: Crea una Orden de Producción, confírmala y haz clic en el botón 'Comprobar disponibilidad'.",
    },
    {
      title: "Modifica plan de producción",
      description:
        "Ajusta sobre la marcha cuántos artículos vas a fabricar en respuesta a una demanda de último minuto.",
      hint: "💡 Pista: Crea una Orden de Producción en estado de borrador o confirmada y cambia el número en 'Cantidad a producir'.",
    },
    {
      title: "Finaliza la fabricación",
      description:
        "Ingresa oficialmente el producto final al inventario y resta automáticamente las piezas consumidas.",
      hint: "💡 Pista: En una Orden de Producción confirmada y con materiales disponibles, haz clic en 'Producir todo' o 'Marcar como Hecho'.",
    },
    {
      title: "Crea Centro de Trabajo",
      description:
        "Define máquinas o zonas físicas de la fábrica para medir cuellos de botella y costos por hora.",
      hint: "💡 Pista: Activa Órdenes de Trabajo en ajustes. Luego ve a Manufactura > Configuración > Centros de Producción y crea uno.",
    },
    {
      title: "Define paso de ensamblaje",
      description:
        "Establece el tiempo estándar que tomará cada paso de la producción en el taller.",
      hint: "💡 Pista: En una Lista de Materiales, ve a la pestaña 'Operaciones', añade un Centro de Trabajo y estima la duración en minutos.",
    },
    {
      title: "Analiza costo de producción",
      description:
        "Descubre exactamente cuánto te costó fabricar un artículo sumando materiales y tiempos de trabajo.",
      hint: "💡 Pista: Fabrica y marca como Hecha una orden de producción. Luego haz clic en el botón inteligente 'Análisis de Costos'.",
    },
  ],
  "Usa códigos de barras": [
    {
      title: "Asigna código de barras",
      description:
        "Prepara un producto vinculándolo a un código de barras para acelerar su escaneo logístico.",
      hint: "💡 Pista: En la app de Inventario, abre la ficha de un producto, busca el campo 'Código de barras' y escribe uno (ej. 12345).",
    },
    {
      title: "Abre la app de escáner",
      description:
        "Ingresa a la interfaz sin distracciones diseñada específicamente para trabajar con lectores láser.",
      hint: "💡 Pista: Vuelve a la pantalla principal de Odoo (Dashboard) y abre la aplicación con el ícono 'Código de Barras'.",
    },
    {
      title: "Escanea una recepción",
      description:
        "Da entrada rápida a la mercancía que acaba de llegar del proveedor usando el escáner.",
      hint: "💡 Pista: Crea una orden de compra. Ve a la app Código de Barras > Recepciones y simula tecleando el código asignado.",
    },
    {
      title: "Imprime etiqueta de producto",
      description:
        "Genera el sticker con el código QR/Barras para pegarlo físicamente en tus artículos.",
      hint: "💡 Pista: En la vista formulario de cualquier producto, haz clic en el icono de engrane (Acción) > 'Imprimir Etiquetas'.",
    },
    {
      title: "Escanea un movimiento interno",
      description:
        "Traslada mercancía de un pasillo a otro confirmando la acción mediante el lector.",
      hint: "💡 Pista: Crea una transferencia interna en Inventario. Luego ve a la app de Código de Barras para validarla tecleando el producto.",
    },
    {
      title: "Activa multi-ubicación",
      description:
        "Permite gestionar estanterías, pasillos y zonas específicas para no perder nada de vista en la bodega.",
      hint: "💡 Pista: Ve a Inventario > Configuración > Ajustes y activa la casilla 'Ubicaciones de almacenamiento'.",
    },
    {
      title: "Crea estantería escaneable",
      description:
        "Asigna un código a una repisa para indicarle al escáner exactamente dónde estás dejando la mercancía.",
      hint: "💡 Pista: Ve a Inventario > Configuración > Ubicaciones. Crea una llamada 'Repisa 1' y ponle un 'Código de barras'.",
    },
    {
      title: "Haz un conteo cíclico",
      description:
        "Recorre el pasillo escaneando productos físicos para corregir discrepancias con el sistema.",
      hint: "💡 Pista: Ve a la app Código de Barras > Ajustes de Inventario y teclea/escanea el código del producto para ajustar su cantidad real.",
    },
    {
      title: "Empaqueta productos",
      description:
        "Agrupa varios artículos sueltos en una caja o pallet, asignándole un código de barras maestro.",
      hint: "💡 Pista: Activa 'Paquetes' en ajustes de Inventario. Crea una entrega y usa el botón 'Poner en paquete' para agrupar las líneas.",
    },
    {
      title: "Rastrea con números de serie",
      description:
        "Identifica cada unidad individualmente de por vida, crucial para garantías o control de calidad.",
      hint: "💡 Pista: Activa Lotes/Números de serie en ajustes de Inventario. Configura un producto para rastrearlo y recibe una unidad asignándole un serial.",
    },
  ],
  "Gestiona a tu equipo": [
    {
      title: "Da de alta a un empleado",
      description:
        "Centraliza los datos personales, de contacto y de trabajo de un nuevo miembro de tu plantilla.",
      hint: "💡 Pista: Entra a la aplicación Empleados, haz clic en Crear y completa su nombre y departamento.",
    },
    {
      title: "Registra un contrato",
      description:
        "Formaliza la relación laboral en el sistema definiendo el sueldo, puesto y horario de trabajo.",
      hint: "💡 Pista: En el perfil del empleado, ve a la pestaña 'RRHH' o usa el botón inteligente 'Contratos' (arriba) para crear uno vigente.",
    },
    {
      title: "Define jerarquía (Manager)",
      description:
        "Establece quién es el jefe directo del empleado para automatizar las aprobaciones de vacaciones o gastos.",
      hint: "💡 Pista: En el formulario del empleado, busca el campo 'Gerente' o 'Responsable' y selecciona a otro usuario del sistema.",
    },
    {
      title: "Abre una vacante",
      description:
        "Inicia un proceso de contratación y abre un embudo (Kanban) para conseguir un nuevo talento.",
      hint: "💡 Pista: Ve a la app de Reclutamiento y crea un nuevo 'Puesto de trabajo' como Especialista en Marketing.",
    },
    {
      title: "Sube un currículum",
      description:
        "Ingresa a un postulante en el flujo de selección vinculando su historial laboral.",
      hint: "💡 Pista: En Reclutamiento, haz clic en el puesto vacante que creaste y añade una nueva 'Solicitud' subiendo un PDF simulado.",
    },
    {
      title: "Avanza a la entrevista",
      description:
        "Actualiza el progreso de un candidato exitoso para no perderlo de vista en el proceso de selección.",
      hint: "💡 Pista: Crea un candidato en Reclutamiento. En la vista Kanban, arrástralo desde la columna Inicial hacia 'Primera Entrevista'.",
    },
    {
      title: "Agenda llamada con candidato",
      description:
        "Asegúrate de no olvidar dar seguimiento y programa un recordatorio oficial de contacto.",
      hint: "💡 Pista: En el perfil de un candidato, usa el Chatter (historial a la derecha) y haz clic en 'Planificar actividad'.",
    },
    {
      title: "Pide vacaciones",
      description:
        "Demuestra la autonomía del empleado solicitando días de descanso directamente al sistema.",
      hint: "💡 Pista: Ve a Ausencias (o Tiempo personal) > Mi panel > Nueva Solicitud, elige el tipo de ausencia y selecciona 2 días en el calendario.",
    },
    {
      title: "Aprueba días libres",
      description:
        "Actúa como gerente autorizando formalmente las vacaciones que pidió tu equipo.",
      hint: "💡 Pista: Solicita vacaciones primero. Luego ve al menú 'Gestión' > 'Ausencias a aprobar' y haz clic en el botón Validar.",
    },
    {
      title: "Revisa el organigrama",
      description:
        "Visualiza de forma clara y gráfica la estructura jerárquica de toda tu empresa.",
      hint: "💡 Pista: Asigna gerentes a tus empleados. Luego ve a la app Empleados, abre un perfil y mira la pestaña 'Organigrama'.",
    },
  ],
  "Digitaliza tu contabilidad": [
    {
      title: "Emite factura al cliente",
      description:
        "Genera el documento fiscal oficial para exigir legalmente el pago de una venta.",
      hint: "💡 Pista: Ve a Contabilidad > Clientes > Facturas. Crea una con un producto y haz clic en el botón 'Confirmar' para darle número contable.",
    },
    {
      title: "Registra un cobro",
      description:
        "Mantén tus finanzas al día indicando en el sistema que el cliente te ha entregado el dinero.",
      hint: "💡 Pista: Crea y confirma una factura de cliente, luego haz clic en 'Registrar Pago' y selecciona efectivo o banco.",
    },
    {
      title: "Registra cuenta por pagar",
      description:
        "Ingresa la factura que te emitió un proveedor por servicios (ej. Internet) para programar su pago.",
      hint: "💡 Pista: Ve a Contabilidad > Proveedores > Facturas y crea el documento detallando el gasto.",
    },
    {
      title: "Agrega tu banco",
      description:
        "Vincula y configura tu cuenta bancaria comercial para poder sincronizar y conciliar movimientos.",
      hint: "💡 Pista: Ve a Contabilidad > Configuración > Diarios contables, y crea un diario seleccionando el tipo 'Banco'.",
    },
    {
      title: "Crea extracto bancario",
      description:
        "Ingresa al sistema los movimientos reales que ocurrieron en el banco para cruzar información.",
      hint: "💡 Pista: En el panel principal de Contabilidad, busca tu tarjeta de Banco, haz clic en los 3 puntos y elige 'Crear extracto'.",
    },
    {
      title: "Concilia pago y banco",
      description:
        'Haz "match" entre el dinero que entró a tu cuenta bancaria y la factura abierta que originó ese cobro.',
      hint: "💡 Pista: Crea una factura, crea un extracto bancario manual por el mismo monto y usa el menú 'Conciliación' para unirlos.",
    },
    {
      title: "Revisa Pérdidas y Ganancias",
      description:
        "Genera en tiempo real el reporte más importante para saber si la empresa gana o pierde dinero.",
      hint: "💡 Pista: Ve a Contabilidad > Informes > Pérdidas y Ganancias (Estado de Resultados).",
    },
    {
      title: "Haz un asiento manual",
      description:
        "Crea un movimiento contable directo, útil para ajustes de fin de mes o nóminas.",
      hint: "💡 Pista: Ve a Contabilidad > Contabilidad > Asientos contables y crea uno nuevo asegurando que el Debe y Haber cuadren.",
    },
    {
      title: "Crea un impuesto local",
      description:
        "Adapta Odoo a las leyes de tu país definiendo un nuevo porcentaje de IVA, ISR o retención.",
      hint: "💡 Pista: Ve a Contabilidad > Configuración > Impuestos y crea uno, por ejemplo, del 16% sobre las ventas.",
    },
    {
      title: "Revisa Balance General",
      description:
        "Obtén una radiografía instantánea de la salud financiera de la empresa (Activos vs Pasivos).",
      hint: "💡 Pista: Ve a Contabilidad > Informes > Balance de Situación y previsualízalo o expórtalo a PDF.",
    },
  ],
  "Cierra tratos": [
    {
      title: "Crea una Oportunidad",
      description:
        "Registra un posible trato de negocio con un prospecto para darle seguimiento hasta el cierre.",
      hint: "💡 Pista: Entra a la app CRM y haz clic en el botón 'Crear' en la vista del tablero Kanban.",
    },
    {
      title: "Crea Razón de Pérdida",
      description:
        "Alimentarás métricas clave al categorizar por qué los clientes dicen que 'no' a tus propuestas.",
      hint: "💡 Pista: Ve a CRM > Configuración > Motivos de pérdida y crea uno nuevo, como 'Precio muy alto'.",
    },
    {
      title: "Pierde una oportunidad",
      description:
        "Limpia tu embudo comercial indicando que un trato se ha caído, manteniendo los datos limpios.",
      hint: "💡 Pista: Crea una Oportunidad en CRM, ábrela y haz clic en el botón rojo superior que dice 'Perdido'.",
    },
    {
      title: "Cotiza desde el CRM",
      description:
        "Acelera las ventas enviando la propuesta económica oficial sin salir de la vista de oportunidad.",
      hint: "💡 Pista: Crea una Oportunidad, ábrela y usa el botón 'Nuevo Presupuesto' para cotizarle directamente.",
    },
    {
      title: "Permite firmas digitales",
      description:
        "Facilita y agiliza que tus clientes aprueben presupuestos legalmente desde su teléfono móvil.",
      hint: "💡 Pista: Ve a Ventas > Configuración > Ajustes, busca la sección de Cotizaciones y activa 'Firma en línea'.",
    },
    {
      title: "Firma desde el Portal",
      description:
        "Simula la experiencia sin fricciones de tu cliente al aceptar electrónicamente un presupuesto.",
      hint: "💡 Pista: Crea una cotización, ábrela y haz clic en el botón 'Vista previa del cliente' para firmarla tú mismo.",
    },
    {
      title: "Valida la firma del cliente",
      description:
        "Comprueba que la rúbrica de tu cliente se guardó automáticamente como documento de respaldo legal.",
      hint: "💡 Pista: Después de firmar un presupuesto online, vuelve a la vista normal de Odoo y revisa el archivo PDF adjunto en el Chatter.",
    },
    {
      title: "Agenda junta de ventas",
      description:
        "Mantén el ritmo del proceso vinculando un evento en tu calendario al prospecto específico.",
      hint: "💡 Pista: En una oportunidad de CRM, haz clic en el botón inteligente 'Reuniones' (arriba) y agenda una junta.",
    },
    {
      title: "Prioriza tus tratos",
      description:
        "Identifica visualmente las oportunidades más lucrativas o calientes en tu embudo de ventas.",
      hint: "💡 Pista: Crea varias oportunidades en el CRM. En la vista Kanban, haz clic en las estrellas de la tarjeta para subir la prioridad.",
    },
    {
      title: "Califica una Iniciativa",
      description:
        "Transforma un contacto frío en una verdadera oportunidad de negocio formal.",
      hint: "💡 Pista: Ve a CRM > Ajustes y activa 'Iniciativas (Leads)'. Crea una, ábrela y usa el botón 'Convertir a oportunidad'.",
    },
  ],
  "Crea tu propia aplicación": [
    {
      title: "Abre el modo Studio",
      description:
        "Activa la herramienta No-Code de desarrollo visual para empezar a personalizar el sistema a tu medida.",
      hint: "💡 Pista: Entra a cualquier aplicación (ej. Contactos) y presiona el ícono superior derecho de la llave y escuadra.",
    },
    {
      title: "Crea un campo de Texto",
      description:
        "Añade un espacio extra en un formulario existente para registrar información vital y específica de tu empresa.",
      hint: "💡 Pista: Abre Studio en un Contacto, agarra el bloque de 'Texto' del panel izquierdo y arrástralo hacia el centro.",
    },
    {
      title: "Crea un Checkbox (Boolean)",
      description:
        "Agrega una casilla ideal para registrar rápidamente datos binarios (ej. ¿Es cliente VIP? Sí/No).",
      hint: "💡 Pista: Abre Studio, arrastra el componente 'Casilla de verificación' (Boolean) al formulario y cámbiale el nombre.",
    },
    {
      title: "Agrega columna a una Lista",
      description:
        "Mejora la visibilidad haciendo que tu nuevo campo aparezca en la tabla general, sin tener que abrir el registro.",
      hint: "💡 Pista: En Studio, cambia el menú superior a 'Vistas' > 'Lista' y arrastra tu nuevo campo hacia los títulos de la tabla.",
    },
    {
      title: "Crea una App en blanco",
      description:
        "Resuelve una necesidad de negocio única construyendo una herramienta desde cero (ej. 'Gestión de Flotilla').",
      hint: "💡 Pista: Desde el panel principal de Odoo, activa Studio y haz clic en el botón 'Nueva aplicación'.",
    },
    {
      title: "Agrega campo de Imagen",
      description:
        "Haz tu aplicación más visual y robusta permitiendo subir fotografías para cada registro.",
      hint: "💡 Pista: En tu aplicación nueva, activa Studio, arrastra el bloque 'Imagen' y ponlo en la esquina superior derecha del formulario.",
    },
    {
      title: "Crea menú desplegable",
      description:
        "Restringe las opciones del usuario a una lista controlada predefinida (ej. Estado: Nuevo, Usado).",
      hint: "💡 Pista: Arrastra el campo 'Selección' a tu app, haz clic en él y define los valores permitidos en el panel izquierdo.",
    },
    {
      title: "Crea acción automatizada",
      description:
        "Quita trabajo manual haciendo que el sistema reaccione solo y envíe correos o modifique campos.",
      hint: "💡 Pista: En tu nueva app con Studio abierto, haz clic en 'Acciones Automatizadas' (menú superior central) y crea una regla.",
    },
    {
      title: "Edita un PDF impreso",
      description:
        "Dale personalidad a tu marca personalizando gráficamente los documentos oficiales que mandas a clientes.",
      hint: "💡 Pista: Abre Studio en la app Facturación, ve a 'Informes', selecciona el PDF y arrastra texto extra o un logo al diseño.",
    },
    {
      title: "Prueba tu desarrollo",
      description:
        "Valida como ingeniero que los cambios estructurales operan correctamente en la interfaz del usuario final.",
      hint: "💡 Pista: Crea una app nueva con campos, cierra Studio haciendo clic en el botón de salir, y crea un registro real.",
    },
  ],
};
