/**
 * TEXTOS Y DATOS DE LA LANDING
 * ---------------------------------------------------------------
 * Este es el único archivo que hay que tocar para cambiar textos,
 * fechas, precios o datos de pago. Lo que dice "POR DEFINIR" falta
 * completarlo.
 */

export const workshop = {
  /** Nombre corto: se usa en el mensaje de WhatsApp y en la pestaña del navegador */
  nombre: "Cierra el año vendiendo más",

  /** Texto pequeño encima del título */
  etiqueta: "Workshop para asesores inmobiliarios",

  /** Título grande del Hero */
  titulo: "Cierra el año con un sistema para vender más",
  /** Parte del título que va resaltada en rojo (debe estar dentro de "titulo") */
  tituloResaltado: "vender más",

  /** Frase de una línea debajo del título */
  resumen: "Y empieza el 2027 facturando en tu negocio inmobiliario.",

  fechas: {
    /** Cómo se muestran las fechas en la página */
    texto: "15 y 16 de diciembre",
    /** Para el calendario grande (escritorio) */
    dias: ["15", "16"],
    mes: "DIC",
    duracion: "2 horas cada día",
    horario: "Hora: POR DEFINIR",
    zona: "Hora de Venezuela",
  },

  /** Número de WhatsApp Business: formato internacional, solo números, sin "+" */
  whatsapp: "584147867379",

  pago: {
    /** Precio total en dólares. null = todavía no definido */
    precioUSD: null as number | null,
    moneda: "USD",
    /** Hasta cuándo se puede pagar el otro 50% */
    fechaLimiteSaldo: "POR DEFINIR",
    /**
     * Métodos de pago. Cada "dato" se muestra con un botón para copiarlo.
     * Borra los que no uses y completa los demás.
     */
    metodos: [
      {
        nombre: "Pago Móvil",
        datos: [
          { etiqueta: "Banco", valor: "POR DEFINIR" },
          { etiqueta: "Teléfono", valor: "POR DEFINIR" },
          { etiqueta: "Cédula / RIF", valor: "POR DEFINIR" },
        ],
      },
      {
        nombre: "Zelle",
        datos: [
          { etiqueta: "Correo", valor: "POR DEFINIR" },
          { etiqueta: "Titular", valor: "POR DEFINIR" },
        ],
      },
      {
        nombre: "Binance (USDT)",
        datos: [{ etiqueta: "Pay ID", valor: "POR DEFINIR" }],
      },
    ],
  },

  /** Mensajes que se escriben solos en WhatsApp. {nombre} y {fechas} se reemplazan. */
  mensajes: {
    completo:
      'Hola, quiero reservar mi cupo para el workshop "{nombre}" ({fechas}). Ya hice el pago completo y te envío el comprobante.\nMi nombre es: ',
    mitad:
      'Hola, quiero reservar mi cupo para el workshop "{nombre}" ({fechas}) con el 50%. Ya hice el pago y te envío el comprobante.\nMi nombre es: ',
  },

  cupos: "Cupos limitados",
} as const;

export type Workshop = typeof workshop;
