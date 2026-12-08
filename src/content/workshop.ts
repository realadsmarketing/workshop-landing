/**
 * TEXTOS Y DATOS DE LA LANDING
 * ---------------------------------------------------------------
 * Este es el único archivo que hay que tocar para cambiar textos,
 * fechas, precios o datos de pago.
 */

export const workshop = {
  /** Cómo se ve el enlace al compartirlo (WhatsApp, Facebook, Instagram, X, LinkedIn) */
  compartir: {
    /** Dirección pública de la landing (cámbiala si usas un dominio propio) */
    url: "https://realadsmarketing.github.io/workshop-landing",
    titulo: "Cierra el año con un sistema para vender más | Workshop Real ADS",
    descripcion:
      "Workshop en vivo por Zoom para asesores inmobiliarios: marca personal, contenido estratégico y embudo de ventas. 15 y 16 de diciembre. Reserva tu cupo.",
    /** Imagen de 1200 × 630 en /public */
    imagen: "/og.jpg",
    imagenAlt: "Workshop Cierra el año con un sistema para vender más, 15 y 16 de diciembre, con Ana Bello y Andrea Isabella López",
  },

  /** Nombre corto: se usa en el mensaje de WhatsApp y en la pestaña del navegador */
  nombre: "Cierra el año vendiendo más",

  /** Texto pequeño encima del título */
  etiqueta: "Workshop en vivo para asesores inmobiliarios",

  /** Título grande del Hero */
  titulo: "Cierra el año con un sistema para vender más",
  /** Parte del título que va resaltada (debe estar dentro de "titulo") */
  tituloResaltado: "vender más",

  /** Frase de una línea debajo del título */
  resumen: "Y empieza el 2027 facturando en tu negocio inmobiliario.",

  fechas: {
    texto: "15 y 16 de diciembre",
    /** Versión corta para pantallas pequeñas */
    textoCorto: "15 y 16 de dic.",
    dias: ["15", "16"],
    mes: "DIC",
    duracion: "2 horas cada día",
    horario: "5:00 pm a 7:00 pm",
    zona: "Hora de Venezuela",
    /** Inicio del primer día, para la cuenta regresiva (-04:00 = hora de Venezuela) */
    inicioISO: "2026-12-15T17:00:00-04:00",
  },

  modalidad: "En vivo por Zoom",

  /** Número de WhatsApp Business: formato internacional, solo números, sin "+" */
  whatsapp: "584165810101",

  fotos: {
    hero: { src: "/fotos/equipo-sonriendo.webp", ancho: 800, alto: 1000 },
    alt: "El equipo de Real ADS que dicta el workshop",
  },

  pago: {
    /** Precio anterior (aparece tachado). null = no mostrar */
    precioAntesUSD: 27 as number | null,
    /** Precio actual en dólares */
    precioUSD: 9.99,
    /** Texto junto al precio */
    ofertaTexto: "Solo por hoy",
    /** Aviso sobre el pago en bolívares */
    notaBolivares: "Pago Móvil en bolívares a tasa BCV del euro del día.",
    /** Hasta cuándo se puede pagar el otro 50% */
    fechaLimiteSaldo: "inicio del workshop (15 de diciembre)",
    /**
     * Métodos de pago. Cada "dato" se muestra con un botón para copiarlo.
     * "copiar" (opcional) es lo que se copia, si es distinto de lo que se ve.
     */
    metodos: [
      {
        nombre: "Pago Móvil",
        nota: "Monto en Bs. a tasa BCV del euro",
        datos: [
          { etiqueta: "Banco", valor: "Mercantil (0105)", copiar: "0105" },
          { etiqueta: "Teléfono", valor: "0414-786-7379", copiar: "04147867379" },
          { etiqueta: "Cédula", valor: "V-26.706.369", copiar: "26706369" },
        ],
      },
      {
        nombre: "Binance",
        nota: "Monto en USDT",
        datos: [{ etiqueta: "Correo Binance Pay", valor: "belloanam26@gmail.com" }],
      },
      {
        nombre: "Zinli",
        nota: "Monto en USD",
        datos: [{ etiqueta: "Correo", valor: "belloanam26@gmail.com" }],
      },
    ],
  },

  /** Mensajes que se escriben solos en WhatsApp. {nombre}, {fechas} y {monto} se reemplazan. */
  mensajes: {
    completo:
      'Hola, quiero reservar mi cupo para el workshop "{nombre}" ({fechas}). Ya hice el pago completo de {monto} y te envío el comprobante.\nMi nombre es: ',
    mitad:
      'Hola, quiero reservar mi cupo para el workshop "{nombre}" ({fechas}) con el 50%. Ya pagué {monto} y te envío el comprobante.\nMi nombre es: ',
  },

  /** Lista de espera: para quien no puede pagar hoy. Llega a WhatsApp para hacer seguimiento. */
  listaEspera: {
    enlace: "¿Aún no puedes pagar? Anótate en la lista de espera",
    /** Versión corta (dentro de la ventana de reserva) */
    enlaceCorto: "¿Aún no puedes pagar? Lista de espera",
    titulo: "Lista de espera",
    texto: "Déjanos tu nombre y te escribimos por WhatsApp para hacerte seguimiento y resolver tus dudas.",
    pregunta: "¿Qué te detiene hoy?",
    motivos: ["El pago", "El horario", "Quiero más información", "Otro motivo"],
    boton: "Anotarme por WhatsApp",
    /** Grupo de WhatsApp de la lista de espera (se muestra después de anotarse) */
    grupo: "https://chat.whatsapp.com/Dq6xeiM7YHAGolI0lHa4zs",
    grupoBoton: "Únete al grupo",
    listo: "¡Casi listo! Envía el mensaje que se abrió en WhatsApp y únete al grupo para enterarte primero de todo.",
    /** {nombre}, {fechas}, {persona} y {motivo} se reemplazan */
    mensaje:
      'Hola, quiero anotarme en la lista de espera del workshop "{nombre}" ({fechas}).\nMi nombre es: {persona}\nLo que me detiene hoy: {motivo}',
  },

  cupos: "Cupos limitados",

  /** Texto del botón que aparece en cada sección y abre la reserva */
  botonSeccion: "Esto es para mí",

  /** Botones de la barra de navegación (id de la sección → texto corto) */
  menu: [
    { id: "para-ti", texto: "Para ti" },
    { id: "aprenderas", texto: "Aprenderás" },
    { id: "recibes", texto: "Incluye" },
    { id: "equipo", texto: "Equipo" },
    { id: "resultados", texto: "Resultados" },
    { id: "preguntas", texto: "Dudas" },
  ],

  /* ---------------- FASE 2: secciones ---------------- */

  paraTi: {
    etiqueta: "¿Es para ti?",
    titulo: "Esto es para ti si…",
    puntos: [
      "Sientes que publicas sin una estrategia clara.",
      "Ya publicas, pero tu crecimiento está estancado.",
      "Quieres un sistema que te diga exactamente qué hacer y qué decir.",
    ],
    nota: "No importa si estás empezando o ya tienes experiencia: es data nueva, actualizada y lista para aplicar.",
  },

  aprenderas: {
    etiqueta: "Lo que aprenderás",
    titulo: "En 2 días aprenderás a",
    puntos: [
      { titulo: "Posicionar tu marca personal", texto: "Como referente indiscutible en tu mercado." },
      { titulo: "Crear contenido estratégico", texto: "Que la gente realmente quiere seguir." },
      { titulo: "Estructurar un embudo de ventas", texto: "Predecible, que multiplique tus cierres." },
      { titulo: "Planificar metas y objetivos", texto: "Para saber qué hacer cada semana." },
      { titulo: "Crecer en redes sociales", texto: "Sin pasar horas pensando qué publicar." },
      { titulo: "Estructurar tu negocio en redes", texto: "Tu negocio inmobiliario, ordenado y visible." },
    ],
  },

  recibes: {
    etiqueta: "Incluido",
    titulo: "Además vas a recibir",
    puntos: [
      { icono: "guia", titulo: "Guías exclusivas", texto: "Paso a paso para aplicar lo aprendido." },
      { icono: "ia", titulo: "Prompts de IA", texto: "Para usar la inteligencia artificial a tu favor." },
      { icono: "comunidad", titulo: "Comunidad exclusiva", texto: "Acceso a nuestra comunidad de asesores." },
      { icono: "grabacion", titulo: "Grabación por 72 horas", texto: "Repasa la clase cuando quieras." },
      { icono: "acompanamiento", titulo: "Acompañamiento", texto: "Seguimos contigo después del workshop." },
    ],
  },

  equipo: {
    etiqueta: "Quiénes te enseñan",
    titulo: "Aprende con quienes lo hacen todos los días",
    foto: { src: "/fotos/equipo-horizontal.webp", ancho: 1400, alto: 933 },
    fotoAlt: "Ana Bello (izquierda) y Andrea Isabella López (derecha), de Real ADS",
    personas: [
      {
        nombre: "Ana Bello",
        rol: "Especialista en marca personal y planificación",
        instagram: "belloanam",
        foto: "/fotos/ana-bello.webp",
      },
      {
        nombre: "Andrea Isabella López",
        rol: "Estratega y consultora, especialista en Marketing Inmobiliario",
        instagram: "andreaisabellal",
        foto: "/fotos/andrea-isabella-lopez.webp",
      },
    ],
    datos: [
      { valor: "1ª", texto: "agencia de marketing inmobiliario de Venezuela" },
      { valor: "6", texto: "años en el sector inmobiliario" },
      { valor: "+200", texto: "asesores inmobiliarios formados" },
    ],
    /** Frase debajo del título */
    texto:
      "Somos la primera agencia de marketing inmobiliario de Venezuela. Hemos formado a más de 200 asesores y tenemos casos de éxito que nos llenan de orgullo.",
  },

  preguntas: {
    etiqueta: "Preguntas frecuentes",
    titulo: "¿Tienes dudas?",
    lista: [
      {
        pregunta: "¿Necesito experiencia previa?",
        respuesta:
          "No. Sirve si estás empezando o si ya tienes experiencia: es información nueva, actualizada y lista para aplicar en tu negocio.",
      },
      {
        pregunta: "¿Cómo y cuándo me conecto?",
        respuesta:
          "Es en vivo por Zoom, el 15 y 16 de diciembre de 5:00 pm a 7:00 pm (hora de Venezuela). Al confirmar tu pago te enviamos el enlace por WhatsApp.",
      },
      {
        pregunta: "¿Cómo puedo pagar?",
        respuesta:
          "Por Pago Móvil (en bolívares a tasa BCV del euro), Binance o Zinli. Puedes pagar el total o reservar tu cupo con el 50%.",
      },
      {
        pregunta: "¿Queda grabado?",
        respuesta:
          "Sí. La clase queda grabada para los asistentes, con acceso por 72 horas. Además tienes acompañamiento y acceso a nuestra comunidad exclusiva.",
      },
    ],
  },

  resultados: {
    etiqueta: "Resultados reales",
    titulo: "Lo que dicen quienes ya trabajaron con nosotras",
    /** Comentarios reales de clientes (sin nombres, a pedido de Real ADS) */
    comentarios: [
      {
        texto: "Todo estuvo 100/10, sin duda repetiría la experiencia.",
        autor: "Miembro de nuestra comunidad inmobiliaria",
      },
      {
        texto: "Son admirables y dan ganas de seguir intentando. Excelentes exponentes, la recepción 10/10.",
        autor: "Participante de nuestro evento",
      },
      {
        texto: "Súper profesional… y un mensaje 100% real, no es publicidad engañosa.",
        autor: "Comentario sobre un video que creamos para un cliente",
      },
      {
        texto: "Todo estuvo excelente. Gracias por esa iniciativa de networking que tanto valor nos aporta a todos.",
        autor: "Miembro de nuestra comunidad inmobiliaria",
      },
    ],
    caso: {
      etiqueta: "Caso de éxito",
      titulo: "Un video creado con IA para un desarrollo inmobiliario",
      foto: { src: "/fotos/video-ia.webp", ancho: 600, alto: 635 },
      fotoAlt: "Toma aérea de un desarrollo inmobiliario en construcción, del video creado con IA",
      metricas: [
        { valor: "368", texto: "me gusta" },
        { valor: "305", texto: "comentarios" },
        { valor: "344", texto: "veces compartido" },
      ],
      nota: "Contenido estratégico + IA = conversación real con potenciales compradores.",
    },
  },

  cierre: {
    titulo: "No esperes a enero para empezar a facturar en grande",
    resaltado: "El momento de liderar el mercado es hoy.",
  },

  redes: {
    marca: { usuario: "realads.ve", nombre: "Real ADS" },
  },
} as const;

export type Workshop = typeof workshop;
