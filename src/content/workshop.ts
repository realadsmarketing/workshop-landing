/**
 * TEXTOS Y DATOS DE LA LANDING
 * ---------------------------------------------------------------
 * Este es el único archivo que hay que tocar para cambiar textos,
 * fechas, precios o datos de pago.
 */

export const workshop = {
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
  whatsapp: "584147867379",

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

  cupos: "Cupos limitados",
} as const;

export type Workshop = typeof workshop;
