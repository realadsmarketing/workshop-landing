/**
 * Presentación "Menos suerte, más estructura" · Farro Experience 2026 · Real ADS
 * Genera un .pptx editable (se importa en Canva, PowerPoint, Keynote y Google Slides).
 * Uso: node generar-presentacion.js <carpeta assets> <salida.pptx>
 */
const pptxgen = require("pptxgenjs");
const React = require("react");
const ReactDOMServer = require("react-dom/server");
const sharp = require("sharp");
const fa = require("react-icons/fa6");
const path = require("path");

const A = process.argv[2];
const OUT = process.argv[3];
const img = (f) => path.join(A, f);

/* ---------- Marca ---------- */
const C = {
  navy: "0A1540", navy2: "0F1F57", red: "EF0643", redS: "D10439", pink: "FF6B8F",
  white: "FFFFFF", muted: "B8C0E0", dim: "8C96C4",
};
const TIT = "Montserrat"; // títulos (en Canva: Montserrat)
const TXT = "Inter";      // texto
const W = 13.333, H = 7.5, M = 0.75;

async function icono(Comp, color = "#FFFFFF", size = 512) {
  const svg = ReactDOMServer.renderToStaticMarkup(React.createElement(Comp, { color, size: String(size) }));
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return "image/png;base64," + png.toString("base64");
}

(async () => {
  const I = {
    mano: await icono(fa.FaRegHand, "#FF6B8F"),
    reloj: await icono(fa.FaRegClock, "#FFFFFF"),
    flecha: await icono(fa.FaArrowRightLong, "#FF6B8F"),
    abajo: await icono(fa.FaArrowDownLong, "#FF6B8F"),
    rayo: await icono(fa.FaBolt, "#FFFFFF"),
    ruta: await icono(fa.FaRoute, "#FFFFFF"),
    ubic: await icono(fa.FaLocationDot, "#FFFFFF"),
    notion: await icono(fa.FaTableColumns, "#FFFFFF"),
    claude: await icono(fa.FaChessKnight, "#FFFFFF"),
    gemini: await icono(fa.FaMagnifyingGlass, "#FFFFFF"),
  };

  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.title = "Menos suerte, más estructura · Farro Experience 2026";
  pres.author = "Real ADS";
  pres.company = "Real ADS";
  pres.theme = { headFontFace: TIT, bodyFontFace: TXT };

  /* ---------- Bloques reutilizables ---------- */
  const secciones = new Set();
  const nueva = (fondo = "bg-a.jpg", seccion) => {
    if (!secciones.has(seccion)) { pres.addSection({ title: seccion }); secciones.add(seccion); }
    const s = pres.addSlide({ sectionTitle: seccion });
    s.background = { path: img(fondo) };
    return s;
  };
  const texto = (s, t, o) => s.addText(t, { isTextBox: true, fontFace: TXT, color: C.white, margin: 0, valign: "top", ...o });
  const etiqueta = (s, t, x = M, y = 0.62, o = {}) =>
    texto(s, t.toUpperCase(), { x, y, w: 11, h: 0.3, fontSize: 13, bold: true, color: C.pink, charSpacing: 4, ...o });
  const titulo = (s, t, o = {}) =>
    texto(s, t, { x: M, y: 0.95, w: W - 2 * M, h: 1.0, fontFace: TIT, bold: true, fontSize: 40, ...o });
  const logoPie = (s) => s.addImage({ path: img("logo-blanco.png"), x: M, y: 6.78, w: 0.95, h: 0.46 });
  const tarjeta = (s, x, y, w, h, o = {}) =>
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
      x, y, w, h, rectRadius: 0.18,
      fill: { color: o.fill || C.white, transparency: o.fill ? 0 : 92 },
      line: { color: o.line || C.white, transparency: o.fill ? 100 : 82, width: 1 },
      ...(o.sombra ? { shadow: { type: "outer", color: "000000", opacity: 0.35, blur: 18, offset: 6, angle: 90 } } : {}),
    });
  const pastilla = (s, t, x, y, w, h, o = {}) => {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: h / 2, fill: { color: o.fill || C.redS }, line: { color: o.fill || C.redS, width: 0 } });
    texto(s, t, { x, y, w, h, align: "center", valign: "middle", fontSize: o.size || 16, bold: true, fontFace: o.font || TXT, color: o.color || C.white, charSpacing: o.cs || 0 });
  };
  const circuloNum = (s, n, x, y, d = 0.55, o = {}) => {
    s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: o.fill || C.redS }, line: { color: o.fill || C.redS, width: 0 } });
    texto(s, String(n), { x, y, w: d, h: d, align: "center", valign: "middle", fontFace: TIT, bold: true, fontSize: o.size || 18 });
  };
  const frase = (s, t, y = 6.25, o = {}) => texto(s, t, { x: M, y, w: 11.8, h: 0.45, fontSize: 19, italic: true, color: C.muted, ...o });
  const qrCard = (s, qr, x, y, d, pie, sub) => {
    tarjeta(s, x, y, d, d, { fill: C.white, sombra: true });
    s.addImage({ path: img(qr), x: x + 0.22, y: y + 0.22, w: d - 0.44, h: d - 0.44 });
    texto(s, pie, { x: x - 0.4, y: y + d + 0.22, w: d + 0.8, h: 0.45, align: "center", fontFace: TIT, bold: true, fontSize: 22 });
    if (sub) texto(s, sub, { x: x - 0.4, y: y + d + 0.68, w: d + 0.8, h: 0.4, align: "center", fontSize: 15, color: C.muted });
  };
  const logoFarro = (s, x, y, w) => {
    const h = w / 1.5;
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: 0.12, fill: { color: "E9EDFA" }, line: { color: "E9EDFA", width: 0 } });
    s.addImage({ path: img("logo-farro.png"), x: x + 0.06, y: y + 0.04, w: w - 0.12, h: h - 0.08 });
  };
  const enunciado = (s, lineas, o = {}) => {
    // lineas: [{t, rosa}]
    texto(s, lineas.map((l, i) => ({ text: l.t, options: { color: l.rosa ? C.pink : C.white, breakLine: i < lineas.length - 1 } })),
      { x: 1.0, y: o.y || 2.0, w: 11.3, h: o.h || 3.6, fontFace: TIT, bold: true, fontSize: o.size || 58, valign: "middle", lineSpacingMultiple: 1.05 });
  };

  /* ====================== PARTE 1 · ANDREA ====================== */

  // 1 · Portada
  let s = nueva("foto-p1.jpg", "Apertura");
  s.addImage({ path: img("logo-blanco.png"), x: M, y: 0.62, w: 2.0, h: 0.96 });
  s.addShape(pres.shapes.LINE, { x: 3.05, y: 0.7, w: 0, h: 0.8, line: { color: C.white, transparency: 60, width: 1 } });
  logoFarro(s, 3.3, 0.55, 1.65);
  etiqueta(s, "Farro Experience 2026", M, 2.35);
  texto(s, [{ text: "MENOS SUERTE,", options: { breakLine: true } }, { text: "MÁS ESTRUCTURA", options: { color: C.pink } }],
    { x: M, y: 2.75, w: 6.6, h: 1.8, fontFace: TIT, bold: true, fontSize: 46, lineSpacingMultiple: 1.0 });
  texto(s, "Tus redes sociales como un imán para atraer clientes potenciales.", { x: M, y: 4.85, w: 5.2, h: 0.8, fontSize: 20, color: C.muted });
  texto(s, [{ text: "Andrea Isabella López  ·  Ana Bello", options: { bold: true, breakLine: true } }, { text: "Real ADS · Marketing inmobiliario", options: { color: C.dim, fontSize: 15 } }],
    { x: M, y: 6.15, w: 7, h: 0.8, fontSize: 19 });
  s.addNotes("APERTURA (las dos en tarima). Pausa, sonrían, miren al público antes de hablar. Andrea presenta el tema: 'Menos suerte, más estructura'.");

  // 2 · Andrea
  s = nueva("foto-p2.jpg", "Andrea Isabella López");
  etiqueta(s, "Andrea Isabella López · CEO de Real ADS", 7.15, 2.15, { w: 5.9, fontSize: 12, charSpacing: 2 });
  texto(s, [{ text: "La suerte no se planifica.", options: { breakLine: true } }, { text: "La estructura sí.", options: { color: C.pink } }],
    { x: 7.15, y: 2.6, w: 5.6, h: 2.3, fontFace: TIT, bold: true, fontSize: 46, lineSpacingMultiple: 1.02 });
  texto(s, "Cómo convertir tus redes en un imán para que lleguen las personas correctas… y que lleguen muchas.",
    { x: 7.15, y: 5.1, w: 5.4, h: 1.1, fontSize: 19, color: C.muted });
  s.addNotes("ANDREA. Presentación personal breve (20 s): quién eres y por qué te pueden creer (primera agencia de marketing inmobiliario de Venezuela, 6 años, +200 asesores formados). Lanza la tesis: la suerte no se planifica, la estructura sí.");

  // 3 · Enunciado
  s = nueva("bg-c.jpg", "Andrea Isabella López");
  etiqueta(s, "El mundo cambió", 1.0, 1.2);
  enunciado(s, [{ t: "Antes de que tú le hables," }, { t: "ya te eligió…" }, { t: "…o ya te descartó.", rosa: true }]);
  s.addNotes("Dilo despacio. Silencio de 2 segundos después de 'ya te eligió'. Luego: '…o ya te descartó'. El comprador investiga antes de contactarte.");

  // 4 · Antes / Hoy
  s = nueva("bg-a.jpg", "Andrea Isabella López");
  etiqueta(s, "El mundo cambió");
  titulo(s, "Hoy gana el que atrae");
  tarjeta(s, M, 2.25, 5.7, 3.75);
  texto(s, "ANTES", { x: M + 0.45, y: 2.6, w: 4.8, h: 0.35, fontSize: 14, bold: true, color: C.dim, charSpacing: 4 });
  texto(s, "Buscar clientes", { x: M + 0.45, y: 3.0, w: 4.8, h: 0.7, fontFace: TIT, bold: true, fontSize: 32 });
  texto(s, [
    { text: "Perseguir, llamar, insistir.", options: { bullet: true, breakLine: true } },
    { text: "Todo dependía de tu esfuerzo diario.", options: { bullet: true, breakLine: true } },
    { text: "El día que no salías a buscar, no vendías.", options: { bullet: true } },
  ], { x: M + 0.45, y: 3.9, w: 4.9, h: 1.8, fontSize: 18, color: C.muted, paraSpaceAfter: 8 });
  s.addImage({ data: I.flecha, x: 6.43, y: 3.85, w: 0.5, h: 0.5 });
  tarjeta(s, 6.88, 2.25, 5.7, 3.75, { fill: C.redS, sombra: true });
  texto(s, "HOY", { x: 7.33, y: 2.6, w: 4.8, h: 0.35, fontSize: 14, bold: true, color: "FFD3DE", charSpacing: 4 });
  texto(s, "Atraer clientes", { x: 7.33, y: 3.0, w: 4.8, h: 0.7, fontFace: TIT, bold: true, fontSize: 32 });
  texto(s, [
    { text: "No depende de tu esfuerzo diario.", options: { bullet: true, breakLine: true } },
    { text: "Depende de tu sistema.", options: { bullet: true, breakLine: true } },
    { text: "El comprador investiga antes de contactarte.", options: { bullet: true } },
  ], { x: 7.33, y: 3.9, w: 4.9, h: 1.8, fontSize: 18, color: "FFE6EC", paraSpaceAfter: 8 });
  logoPie(s);
  s.addNotes("Contraste antes / hoy. Pregunta al público: '¿Cuántos siguen saliendo a buscar a cada cliente?'.");

  // 5 · Embudo
  s = nueva("bg-b.jpg", "Andrea Isabella López");
  etiqueta(s, "El embudo");
  titulo(s, "La publicidad sola no hace magia");
  const embudo = [
    ["ATRAES", "Contenido de alcance para que te conozca gente nueva", 7.9, M, null],
    ["GENERAS CONFIANZA", "Autoridad, casos reales y tu criterio: dejas de ser un asesor más", 6.7, M + 0.6, null],
    ["CONVIERTES", "La propiedad, la oferta y el llamado a la acción", 5.5, M + 1.2, C.redS],
  ];
  embudo.forEach(([t, d, w, x, f], i) => {
    const y = 2.25 + i * 1.3;
    tarjeta(s, x, y, w, 1.1, f ? { fill: f } : {});
    texto(s, t, { x: x + 0.4, y: y + 0.17, w: w - 0.6, h: 0.4, fontFace: TIT, bold: true, fontSize: 20, charSpacing: 2 });
    texto(s, d, { x: x + 0.4, y: y + 0.6, w: w - 0.6, h: 0.4, fontSize: 15, color: f ? "FFE6EC" : C.muted });
  });
  tarjeta(s, 9.05, 2.25, 3.55, 3.7);
  texto(s, "La pauta multiplica lo que ya tienes", { x: 9.4, y: 2.6, w: 2.95, h: 1.4, fontFace: TIT, bold: true, fontSize: 23 });
  texto(s, [{ text: "Con estructura,", options: { breakLine: true } }, { text: "multiplica clientes.", options: { color: C.white, bold: true, breakLine: true } },
    { text: " ", options: { breakLine: true } }, { text: "Sin estructura,", options: { breakLine: true } }, { text: "multiplica ruido.", options: { color: C.pink, bold: true } }],
    { x: 9.4, y: 4.05, w: 2.95, h: 1.7, fontSize: 16, color: C.muted });
  frase(s, "Sin contexto, la pauta solo multiplica el ruido.");
  logoPie(s);
  s.addNotes("Embudo de tres etapas. Remata: 'Sin contexto, la pauta solo multiplica el ruido'.");

  // 6 · Niveles de conciencia
  s = nueva("bg-a.jpg", "Andrea Isabella López");
  etiqueta(s, "A quién y cómo hablarle");
  titulo(s, "Háblale a uno, en su momento");
  const niveles = [["No sabe que tiene un problema", "Edúcalo"], ["Ya lo sabe", "Valídalo"], ["Compara opciones", "Oriéntalo"], ["Ya te conoce", "Autoridad y casos"], ["Listo para comprar", "Oferta directa"]];
  niveles.forEach(([t, a], i) => {
    const w = 2.25, x = M + i * (w + 0.19), alto = 2.75 + i * 0.33, y = 6.3 - alto, ult = i === 4;
    tarjeta(s, x, y, w, alto, ult ? { fill: C.redS, sombra: true } : {});
    circuloNum(s, i + 1, x + 0.3, y + 0.3, 0.55, ult ? { fill: C.white } : {});
    if (ult) texto(s, "5", { x: x + 0.3, y: y + 0.3, w: 0.55, h: 0.55, align: "center", valign: "middle", fontFace: TIT, bold: true, fontSize: 18, color: C.redS });
    texto(s, t, { x: x + 0.3, y: y + 1.05, w: w - 0.45, h: 0.95, fontFace: TIT, bold: true, fontSize: 16 });
    texto(s, a, { x: x + 0.3, y: y + alto - 0.62, w: w - 0.5, h: 0.4, fontSize: 16, bold: true, color: ult ? "FFE6EC" : C.pink });
  });
  frase(s, "Meta segmenta por tus creativos: si tu video le habla a todos, no se lo muestra a nadie.", 6.55, { fontSize: 16 });
  s.addNotes("Cinco niveles de conciencia. La oferta directa solo funciona con el nivel 5; a los demás los acompañas hasta ahí. Ejemplo: revisa tus últimas 9 publicaciones: si todas son nivel 5, ya sabes por qué no te escriben.");

  // 7 · Pirámide al revés
  s = nueva("bg-b.jpg", "Andrea Isabella López");
  etiqueta(s, "La pirámide de las ventas hoy");
  titulo(s, "Fíjense: está al revés");
  const piramide = [["Marketing digital", "Atrae", "Sin atracción no hay a quién venderle", 11.85], ["Sistematización", "Ordena", "Mensajes, respuestas rápidas, la ruta por donde te escriben", 10.4], ["Automatización", "Escala", "Lo que se repite lo hace el sistema", 8.95], ["Ventas", "Cierras", "Con quien ya llega listo", 7.5]];
  piramide.forEach(([n, v, d, w], i) => {
    const y = 2.2 + i * 1.0, ult = i === 3;
    tarjeta(s, M, y, w, 0.82, ult ? { fill: C.redS, sombra: true } : {});
    texto(s, String(i + 1), { x: M + 0.3, y, w: 0.4, h: 0.82, valign: "middle", fontFace: TIT, bold: true, fontSize: 20, color: ult ? C.white : C.pink });
    texto(s, n, { x: M + 0.85, y, w: 3.0, h: 0.82, valign: "middle", fontFace: TIT, bold: true, fontSize: 20 });
    texto(s, v, { x: M + 3.95, y, w: 1.4, h: 0.82, valign: "middle", fontFace: TIT, bold: true, fontSize: 19, color: ult ? C.white : C.pink });
    texto(s, d, { x: M + 5.4, y, w: w - 5.6, h: 0.82, valign: "middle", fontSize: 15, color: ult ? "FFE6EC" : C.muted });
  });
  frase(s, "La venta es el resultado, no el punto de partida. Eso no es suerte: es estructura.", 6.3);
  logoPie(s);
  s.addNotes("La pirámide al revés: primero atraes, ordenas y escalas; la venta llega con quien ya viene listo.");

  // 8 · El marketing no es un gasto
  s = nueva("bg-a.jpg", "Andrea Isabella López");
  etiqueta(s, "El beneficio");
  titulo(s, "El marketing no es un gasto");
  tarjeta(s, M, 2.25, 5.75, 3.6, { fill: C.redS, sombra: true });
  texto(s, "CON ESTRATEGIA", { x: M + 0.45, y: 2.6, w: 5, h: 0.35, fontSize: 14, bold: true, color: "FFD3DE", charSpacing: 4 });
  texto(s, "Vendes más", { x: M + 0.45, y: 3.05, w: 5, h: 0.9, fontFace: TIT, bold: true, fontSize: 44 });
  texto(s, "y cada cliente te cuesta menos", { x: M + 0.45, y: 3.95, w: 5, h: 0.5, fontSize: 20, color: "FFE6EC" });
  texto(s, "Más alcance, mejores clientes potenciales y menos esfuerzo por cada cierre.", { x: M + 0.45, y: 4.75, w: 4.9, h: 0.8, fontSize: 16, color: "FFE6EC" });
  tarjeta(s, 6.83, 2.25, 5.75, 3.6);
  texto(s, "CUANDO LO RECORTAS", { x: 7.28, y: 2.6, w: 5, h: 0.35, fontSize: 14, bold: true, color: C.dim, charSpacing: 4 });
  texto(s, "Vendes menos", { x: 7.28, y: 3.05, w: 5, h: 0.9, fontFace: TIT, bold: true, fontSize: 44, color: C.muted });
  texto(s, "y cada cliente te cuesta más", { x: 7.28, y: 3.95, w: 5, h: 0.5, fontSize: 20, color: C.muted });
  texto(s, "Más esfuerzo, más dinero y más dependencia de la suerte.", { x: 7.28, y: 4.75, w: 4.9, h: 0.8, fontSize: 16, color: C.dim });
  frase(s, "El marketing bien hecho no te cuesta. Te ahorra.", 6.2);
  logoPie(s);
  s.addNotes("Remata: 'El marketing bien hecho no te cuesta. Te ahorra.'");

  // 9 · El sistema no se queda en tu oficina
  s = nueva("bg-b.jpg", "Andrea Isabella López");
  etiqueta(s, "Visibilidad y alcance");
  titulo(s, "El sistema no se queda en tu oficina", { fontSize: 38 });
  texto(s, "Si el mercado no te ve, para el mercado no existes.", { x: M, y: 1.85, w: 11, h: 0.45, fontSize: 20, color: C.muted });
  [["01", "Atraer", "A las personas correctas, con mensaje y embudo"], ["02", "Llegar lejos", "Visibilidad y alcance más allá de tu oficina"], ["03", "Cerrar", "Seguimiento y cierre con quien ya llega listo"]].forEach(([n, t, d], i) => {
    const x = M + i * 3.98;
    tarjeta(s, x, 2.7, 3.75, 3.2);
    texto(s, n, { x: x + 0.4, y: 2.95, w: 3, h: 1.0, fontFace: TIT, bold: true, fontSize: 54, color: C.pink });
    texto(s, t, { x: x + 0.4, y: 4.05, w: 3, h: 0.55, fontFace: TIT, bold: true, fontSize: 26 });
    texto(s, d, { x: x + 0.4, y: 4.7, w: 3.0, h: 0.9, fontSize: 16, color: C.muted });
  });
  frase(s, "Gana el que atrae y el que más lejos llega.", 6.25);
  logoPie(s);
  s.addNotes("Tres verbos: atraer, llegar lejos, cerrar.");

  // 10 · Cuatro consejos
  s = nueva("bg-a.jpg", "Andrea Isabella López");
  etiqueta(s, "Cuatro consejos para cerrar el año");
  titulo(s, "Qué pueden hacer desde mañana");
  [["Dejen de hacer publicidad como antes", "Define a tu cliente ideal, háblale directo y deja que tus creativos hagan la segmentación."],
   ["Automaticen todo… menos la atención", "Bienvenida, catálogo y respuestas frecuentes las hace el sistema. La conversación es tuya."],
   ["Creen contenido conociendo su embudo", "Cada pieza con una etapa y un objetivo: conversaciones reales con gente que puede comprar."],
   ["Planifiquen su marca y su negocio", "Los grandes resultados no se improvisan. Enero no se construye en enero: se construye ahora."]].forEach(([t, d], i) => {
    const x = M + (i % 2) * 6.0, y = 2.1 + Math.floor(i / 2) * 2.0;
    tarjeta(s, x, y, 5.8, 1.85);
    circuloNum(s, i + 1, x + 0.35, y + 0.35, 0.6, { size: 20 });
    texto(s, t, { x: x + 1.2, y: y + 0.25, w: 4.35, h: 0.65, fontFace: TIT, bold: true, fontSize: 17, valign: "middle" });
    texto(s, d, { x: x + 1.2, y: y + 0.98, w: 4.35, h: 0.8, fontSize: 15, color: C.muted });
  });
  frase(s, "El año todavía no termina.", 6.25, { color: C.pink, italic: false, bold: true });
  logoPie(s);
  s.addNotes("Cuatro acciones concretas. Cierra con energía: 'El año todavía no termina'.");

  // 11 · Enunciado
  s = nueva("bg-c.jpg", "Andrea Isabella López");
  enunciado(s, [{ t: "La suerte puede traerte" }, { t: "un buen mes." }, { t: "La estructura te trae" , rosa: true }, { t: "un buen año.", rosa: true }], { size: 56, y: 1.4, h: 4.6 });
  s.addNotes("Frase de cierre de Andrea. Pausa larga antes de pasar al regalo.");

  // 12 · QR guía Andrea
  s = nueva("bg-b.jpg", "Andrea Isabella López");
  etiqueta(s, "Un regalo para ustedes", M, 1.0);
  texto(s, "Guía Real ADS", { x: M, y: 1.4, w: 6.8, h: 1.0, fontFace: TIT, bold: true, fontSize: 52 });
  texto(s, "Tu sistema de atracción y ventas", { x: M, y: 2.4, w: 6.8, h: 0.55, fontFace: TIT, bold: true, fontSize: 26, color: C.pink });
  texto(s, "Todo lo que acabamos de ver, convertido en preguntas, ejercicios y un plan de acción de 3 semanas.", { x: M, y: 3.15, w: 6.0, h: 0.9, fontSize: 18, color: C.muted });
  ["Diagnóstico", "Cliente ideal", "Embudo", "Niveles de conciencia", "Pirámide", "Publicidad", "Plan de acción"].forEach((t, i) => {
    const fila = i < 4 ? 0 : 1, col = i < 4 ? i : i - 4;
    const anchos = [1.75, 1.85, 1.3, 2.6], anchos2 = [1.4, 1.55, 1.95];
    const w = fila === 0 ? anchos[col] : anchos2[col];
    const x = M + (fila === 0 ? anchos.slice(0, col).reduce((a, b) => a + b + 0.15, 0) : anchos2.slice(0, col).reduce((a, b) => a + b + 0.15, 0));
    pastilla(s, `${i + 1} · ${t}`, x, 4.3 + fila * 0.62, w, 0.48, { fill: "1E2E78", size: 13 });
  });
  s.addImage({ path: img("portada-guia-andrea-1.jpg"), x: 7.25, y: 1.45, w: 2.15, h: 2.78, sizing: { type: "cover", w: 2.15, h: 2.78 }, shadow: { type: "outer", color: "000000", opacity: 0.4, blur: 14, offset: 6, angle: 90 } });
  qrCard(s, "qr-guia-andrea.png", 9.85, 1.3, 2.75, "Escanea y es tuya", "PDF gratis · 6 páginas");
  s.addNotes("ANDREA: 'Esto es para ustedes. Escaneen el código, descárguenla y esta semana completen el diagnóstico.' Deja la lámina 30–45 segundos en pantalla para que todos escaneen. Luego presenta a Ana.");

  /* ====================== PARTE 2 · ANA ====================== */

  // 13 · Ana
  s = nueva("foto-p11.jpg", "Ana Bello");
  etiqueta(s, "Ana Bello  ·  Socia de Real ADS", M, 2.15);
  texto(s, [{ text: "VAMOS POR", options: { breakLine: true } }, { text: "TU 2027", options: { color: C.pink } }],
    { x: M, y: 2.5, w: 6.6, h: 2.9, fontFace: "Anton", fontSize: 104, lineSpacingMultiple: 0.92 });
  texto(s, "Planificación, proyección y organización. Primero te conoces, después construyes el plan.", { x: M, y: 5.85, w: 5.6, h: 1.0, fontSize: 19, color: C.muted });
  s.addNotes("GANCHO (0:00 a 0:35). [Sube con energía. Sonríe. Haz una pausa antes de hablar.] 'Buenas tardes, Farro. Soy Ana Bello, socia de Andrea en Real ADS, y antes de empezar quiero hacerles una pregunta.'");

  // 14 · Mano arriba
  s = nueva("bg-a.jpg", "Ana Bello");
  etiqueta(s, "Una pregunta", M, 1.2);
  texto(s, "Levanten la mano si alguna vez…", { x: M, y: 1.65, w: 8.5, h: 0.6, fontSize: 26, color: C.muted });
  texto(s, [{ text: "subieron un carrusel de una propiedad, le metieron publicidad… ", options: {} }, { text: "y esperaron que llegaran los clientes.", options: { color: C.pink } }],
    { x: M, y: 2.5, w: 8.4, h: 3.4, fontFace: TIT, bold: true, fontSize: 44, lineSpacingMultiple: 1.05 });
  s.addImage({ data: I.mano, x: 9.6, y: 2.0, w: 2.9, h: 2.9 });
  s.addNotes("[Levanta la mano.] 'Levanten la mano los que alguna vez subieron un carrusel de una propiedad, le metieron publicidad… y esperaron que llegaran los clientes.' [Pausa. Sonríe.] 'Tranquilos, no están solos. Hoy les voy a explicar por qué eso es dinero perdido y cuál es el orden correcto para planificar su 2027.'");

  // 15 · Enunciado
  s = nueva("bg-c.jpg", "Ana Bello");
  enunciado(s, [{ t: "Un año sin plan" }, { t: "no es un año libre:" }, { t: "es un año que decide", rosa: true }, { t: "por ti.", rosa: true }], { size: 56, y: 1.4, h: 4.6 });
  s.addNotes("'Porque un año sin plan no es un año libre: es un año que decide por ti.' (Frase para memorizar n.º 1.)");

  // 16 · El orden
  s = nueva("bg-b.jpg", "Ana Bello");
  etiqueta(s, "El orden correcto");
  titulo(s, "Antes de pautar, ordénate");
  [["01", "Conócete"], ["02", "Planifica"], ["03", "Organiza"], ["04", "Crea contenido"], ["05", "Publicidad"]].forEach(([n, t], i) => {
    const w = 2.15, x = M + i * (w + 0.26), ult = i === 4;
    tarjeta(s, x, 2.55, w, 2.75, ult ? { fill: C.redS, sombra: true } : {});
    texto(s, n, { x: x + 0.3, y: 2.8, w: w - 0.5, h: 1.0, fontFace: TIT, bold: true, fontSize: 48, color: ult ? C.white : C.pink });
    texto(s, t, { x: x + 0.3, y: 3.95, w: w - 0.45, h: 0.9, fontFace: TIT, bold: true, fontSize: 20 });
    if (ult) texto(s, "al final", { x: x + 0.3, y: 4.7, w: w - 0.5, h: 0.4, fontSize: 16, bold: true, color: "FFD3DE" });
    if (i < 4) s.addImage({ data: I.flecha, x: x + w + 0.02, y: 3.8, w: 0.22, h: 0.22 });
  });
  frase(s, "Objetivo · Público · Identidad · Planificación · Organización · Contenido · y al final, publicidad.", 5.85, { fontSize: 17 });
  logoPie(s);
  s.addNotes("Mapa de la charla (5 segundos, sin explicar): 'Este es el orden. Vamos paso a paso.'");

  // 17 · 01 Conócete
  s = nueva("bg-a.jpg", "Ana Bello");
  texto(s, "01", { x: M, y: 1.0, w: 4.2, h: 1.9, fontFace: TIT, bold: true, fontSize: 130, color: C.pink });
  texto(s, "Conócete", { x: M, y: 2.95, w: 4.3, h: 0.9, fontFace: TIT, bold: true, fontSize: 46 });
  texto(s, "El primer paso no es crear contenido. Es conocerte.", { x: M, y: 3.95, w: 4.0, h: 1.0, fontSize: 19, color: C.muted });
  [["¿Qué quiero lograr con mis redes?", "Captar, vender o posicionarme: cada objetivo lleva un camino distinto."],
   ["¿A quién le hablo?", "Si le hablas a todo el mundo, no le hablas a nadie."],
   ["¿Qué tipo de asesor soy?", "Inversión, lujo, familiar, proyectos. ¿Qué te diferencia?"],
   ["¿Qué formatos y lenguaje uso?", "Cámara, recorridos, entrevistas. ¿Cómo hablas tú?"]].forEach(([q, d], i) => {
    const y = 1.15 + i * 1.3;
    tarjeta(s, 5.45, y, 7.13, 1.12);
    circuloNum(s, i + 1, 5.75, y + 0.28, 0.56);
    texto(s, q, { x: 6.55, y: y + 0.16, w: 5.85, h: 0.45, fontFace: TIT, bold: true, fontSize: 18 });
    texto(s, d, { x: 6.55, y: y + 0.6, w: 5.85, h: 0.4, fontSize: 15, color: C.muted });
  });
  logoPie(s);
  s.addNotes("BLOQUE 1 · CONÓCETE (0:35 a 3:25). 'El primer paso no es crear contenido. El primer paso es conocerte. Antes de publicar una sola cosa, respóndanse cuatro preguntas…' [Lee las 4.] [Pausa. Cambia de ritmo.] 'Y aquí está el error número uno: tratar un deseo como si fuera una meta.'");

  // 18 · Deseo → Meta
  s = nueva("bg-b.jpg", "Ana Bello");
  etiqueta(s, "01 · Del deseo al número");
  titulo(s, "Un deseo no se puede planificar");
  ["RESULTADO", "NÚMERO", "FECHA"].forEach((t, i) => {
    pastilla(s, t, M + i * 3.0, 2.2, 2.45, 0.72, { size: 17, cs: 3 });
    if (i < 2) texto(s, "+", { x: M + 2.45 + i * 3.0, y: 2.2, w: 0.55, h: 0.72, align: "center", valign: "middle", fontFace: TIT, bold: true, fontSize: 28, color: C.muted });
  });
  texto(s, "= una meta", { x: 9.75, y: 2.2, w: 2.9, h: 0.72, valign: "middle", fontFace: TIT, bold: true, fontSize: 26 });
  tarjeta(s, M, 3.35, 5.7, 2.55);
  texto(s, "DESEO", { x: M + 0.45, y: 3.65, w: 5, h: 0.35, fontSize: 14, bold: true, color: C.dim, charSpacing: 4 });
  texto(s, "“Quiero vender más”", { x: M + 0.45, y: 4.1, w: 5, h: 0.8, fontFace: TIT, bold: true, fontSize: 30, color: C.muted });
  texto(s, "No se puede planificar.", { x: M + 0.45, y: 5.1, w: 5, h: 0.4, fontSize: 16, color: C.dim });
  tarjeta(s, 6.88, 3.35, 5.7, 2.55, { fill: C.redS, sombra: true });
  texto(s, "META", { x: 7.33, y: 3.65, w: 5, h: 0.35, fontSize: 14, bold: true, color: "FFD3DE", charSpacing: 4 });
  texto(s, "“Quiero cerrar 8 operaciones antes del 31 de diciembre de 2027”", { x: 7.33, y: 4.05, w: 4.95, h: 1.1, fontFace: TIT, bold: true, fontSize: 21 });
  texto(s, "Eso sí lo puedes planificar.", { x: 7.33, y: 5.25, w: 5, h: 0.4, fontSize: 16, color: "FFE6EC" });
  frase(s, "Los números son un ejemplo: pon los tuyos.", 6.25, { fontSize: 16 });
  logoPie(s);
  s.addNotes("'“Quiero vender más.” “Quiero crecer en redes.” Eso es un deseo, y un deseo no se puede planificar. Una meta tiene tres partes: resultado, número y fecha.' → '“Quiero vender más” se convierte en “Quiero cerrar 8 operaciones antes del 31 de diciembre de 2027.” Eso sí lo puedes planificar. Pero para ponerle número a tu meta, primero tienes que conocerte. Saquen el celular. Dos pasos.'");

  // 19 · Ejercicio balance
  s = nueva("bg-a.jpg", "Ana Bello");
  etiqueta(s, "Ejercicio en vivo · Saquen el celular");
  titulo(s, "Tu balance de 2026");
  s.addShape(pres.shapes.OVAL, { x: 10.85, y: 0.6, w: 1.75, h: 1.75, fill: { color: C.redS }, line: { color: C.pink, width: 3 } });
  s.addImage({ data: I.reloj, x: 11.48, y: 0.82, w: 0.5, h: 0.5 });
  texto(s, "40 s", { x: 10.85, y: 1.35, w: 1.75, h: 0.6, align: "center", fontFace: TIT, bold: true, fontSize: 26 });
  [["¿Qué me dio resultados este año?", "Eso lo escalas."], ["¿Qué me quitó tiempo y no me dio nada?", "Eso lo sueltas."], ["¿Qué evité hacer, aunque sabía que debía?", "Eso es lo que te está frenando."]].forEach(([q, r], i) => {
    const y = 2.45 + i * 1.18, ult = i === 2;
    tarjeta(s, M, y, 11.85, 1.0, ult ? { fill: C.redS, sombra: true } : {});
    texto(s, String(i + 1), { x: M + 0.35, y, w: 0.6, h: 1.0, valign: "middle", fontFace: TIT, bold: true, fontSize: 30, color: ult ? C.white : C.pink });
    texto(s, q, { x: M + 1.1, y, w: 6.9, h: 1.0, valign: "middle", fontFace: TIT, bold: true, fontSize: 21 });
    texto(s, r, { x: M + 8.1, y, w: 3.6, h: 1.0, valign: "middle", fontSize: 17, bold: true, color: ult ? "FFE6EC" : C.pink });
  });
  frase(s, "Miren la línea tres: casi siempre ahí está la respuesta que no querían ver.", 6.2);
  logoPie(s);
  s.addNotes("PASO 1: TU BALANCE DE 2026 (40 segundos). 'Escriban tres líneas…' [Lee las 3.] [Espera 30 a 40 segundos. Camina por la tarima.] 'Miren la línea tres. Casi siempre ahí está la respuesta que no querían ver.'");

  // 20 · Ejercicio frase
  s = nueva("bg-c.jpg", "Ana Bello");
  etiqueta(s, "Ejercicio en vivo · Tu frase de posicionamiento", 1.0, 1.0);
  s.addShape(pres.shapes.OVAL, { x: 10.85, y: 0.6, w: 1.75, h: 1.75, fill: { color: C.redS }, line: { color: C.pink, width: 3 } });
  s.addImage({ data: I.reloj, x: 11.48, y: 0.82, w: 0.5, h: 0.5 });
  texto(s, "20 s", { x: 10.85, y: 1.35, w: 1.75, h: 0.6, align: "center", fontFace: TIT, bold: true, fontSize: 26 });
  texto(s, [{ text: "“Soy asesor/a de ", options: {} }, { text: "______", options: { color: C.pink } }, { text: ",", options: { breakLine: true } },
    { text: "para personas que quieren ", options: {} }, { text: "______", options: { color: C.pink } }, { text: ".”", options: {} }],
    { x: 1.0, y: 2.3, w: 11.6, h: 2.1, fontFace: TIT, bold: true, fontSize: 40, lineSpacingMultiple: 1.1 });
  texto(s, "Ejemplo: “Soy asesora de proyectos en preventa, para familias jóvenes que quieren su primer apartamento.”", { x: 1.0, y: 4.65, w: 10.5, h: 0.8, fontSize: 19, italic: true, color: C.muted });
  texto(s, "Si no puedes decir quién eres en una frase, tu cliente tampoco te va a entender.", { x: 1.0, y: 5.75, w: 11, h: 0.5, fontSize: 21, bold: true });
  s.addNotes("PASO 2: TU FRASE (20 segundos). 'Completen esta frase…' [Lee el ejemplo.] [Espera 20 segundos.] 'Si no puedes decir quién eres en una frase, tu cliente tampoco te va a entender. Esa frase es la base de todo lo que vas a publicar.' PUENTE: 'Ya sabes quién eres y tienes un número. Ahora toca convertir ese número en un plan.'");

  // 21 · 02 Planifica hacia atrás
  s = nueva("bg-b.jpg", "Ana Bello");
  etiqueta(s, "02 · Planifica hacia atrás");
  titulo(s, "Parte del resultado y devuélvete");
  [["8", "cierres en el año", "Tu meta"], ["40", "visitas", "Si cierras 1 de cada 5"], ["160", "conversaciones", "Si 1 de cada 4 termina en visita"], ["3", "conversaciones por semana", "Unas 13 al mes"]].forEach(([n, t, d], i) => {
    const w = 2.75, x = M + i * (w + 0.28), ult = i === 3;
    tarjeta(s, x, 2.3, w, 3.2, ult ? { fill: C.redS, sombra: true } : {});
    texto(s, n, { x: x + 0.35, y: 2.55, w: w - 0.5, h: 1.2, fontFace: TIT, bold: true, fontSize: 66, color: ult ? C.white : C.pink });
    texto(s, t, { x: x + 0.35, y: 3.85, w: w - 0.5, h: 0.75, fontFace: TIT, bold: true, fontSize: 19 });
    texto(s, d, { x: x + 0.35, y: 4.7, w: w - 0.5, h: 0.6, fontSize: 15, color: ult ? "FFE6EC" : C.muted });
    if (i < 3) s.addImage({ data: I.flecha, x: x + w + 0.03, y: 3.75, w: 0.22, h: 0.22 });
  });
  texto(s, [{ text: "Ya no es “quiero 8 cierres”. Es ", options: { color: C.muted } }, { text: "“esta semana necesito 3 conversaciones”.", options: { bold: true } }, { text: " Eso se puede hacer un lunes.", options: { color: C.muted } }],
    { x: M, y: 5.85, w: 11.85, h: 0.7, fontSize: 19 });
  logoPie(s);
  s.addNotes("BLOQUE 2 · PLANIFICA HACIA ATRÁS (3:25 a 5:45). 'El secreto es planificar hacia atrás. La mayoría planifica hacia adelante: voy a publicar mucho y a ver qué pasa. Los que logran sus metas parten del resultado y se devuelven.' [Recorre la escalera.] [Pausa.] 'Ya no es quiero 8 cierres. Es esta semana necesito tener 3 conversaciones. Eso se puede hacer un lunes.' (Los números son un ejemplo; si tienes cifras reales tuyas o de un cliente, pegan más.)");

  // 22 · El plan baja solo
  s = nueva("bg-a.jpg", "Ana Bello");
  etiqueta(s, "Del año a la semana");
  titulo(s, "El plan baja solo");
  [["AÑO", "Tu meta con número y fecha"], ["TRIMESTRE", "Máximo tres prioridades"], ["MES", "Calendario de contenido y recorridos grabados en bloque"], ["SEMANA", "El domingo, 20 minutos: qué grabas, a quién sigues, qué número revisas"]].forEach(([k, d], i) => {
    const y = 2.2 + i * 0.98;
    tarjeta(s, M, y, 7.9, 0.82);
    texto(s, k, { x: M + 0.35, y, w: 2.1, h: 0.82, valign: "middle", fontFace: TIT, bold: true, fontSize: 18, color: C.pink, charSpacing: 3 });
    texto(s, d, { x: M + 2.5, y, w: 5.2, h: 0.82, valign: "middle", fontSize: 16, color: C.muted });
  });
  tarjeta(s, 9.0, 2.2, 3.6, 3.76, { fill: C.redS, sombra: true });
  texto(s, "UN SOLO NÚMERO MANDA", { x: 9.35, y: 2.55, w: 3.0, h: 0.75, fontSize: 14, bold: true, color: "FFD3DE", charSpacing: 3 });
  texto(s, "¿Cuántas conversaciones tuve esta semana?", { x: 9.35, y: 3.35, w: 3.0, h: 2.2, fontFace: TIT, bold: true, fontSize: 25 });
  frase(s, "Lo que se mide, se mejora.", 6.25, { color: C.pink, italic: false, bold: true });
  logoPie(s);
  s.addNotes("'Y desde ahí el plan baja solo: del año a trimestres, con máximo tres prioridades; del trimestre al mes, con tu calendario de contenido y los recorridos programados, grabados en bloque; y del mes a la semana con un hábito: el domingo, 20 minutos. Un solo número manda: cuántas conversaciones tuve esta semana. Lo que se mide, se mejora.' (Frase n.º 3.)");

  // 23 · IA
  s = nueva("bg-b.jpg", "Ana Bello");
  etiqueta(s, "Tus herramientas");
  titulo(s, "La IA es tu socia, con instrucciones claras", { fontSize: 36 });
  [[I.notion, "Notion", "Tu tablero", "Arriba tu meta del año. Abajo tres columnas: Ideas · Grabado · Publicado."],
   [I.claude, "Claude", "Tu estratega", "Calcula tus conversaciones al mes y arma tu calendario en minutos."],
   [I.gemini, "Gemini", "Tu investigador", "Qué busca tu público y qué se está hablando en el mercado."]].forEach(([ic, n, r, d], i) => {
    const x = M + i * 3.98;
    tarjeta(s, x, 2.1, 3.75, 2.65);
    s.addShape(pres.shapes.OVAL, { x: x + 0.35, y: 2.4, w: 0.75, h: 0.75, fill: { color: C.redS }, line: { color: C.redS, width: 0 } });
    s.addImage({ data: ic, x: x + 0.53, y: 2.58, w: 0.39, h: 0.39 });
    texto(s, n, { x: x + 1.3, y: 2.38, w: 2.3, h: 0.45, fontFace: TIT, bold: true, fontSize: 24 });
    texto(s, r, { x: x + 1.3, y: 2.83, w: 2.3, h: 0.35, fontSize: 15, bold: true, color: C.pink });
    texto(s, d, { x: x + 0.35, y: 3.45, w: 3.1, h: 1.1, fontSize: 15, color: C.muted });
  });
  tarjeta(s, M, 4.98, 11.85, 1.05, { fill: "1E2E78" });
  texto(s, [{ text: "Prompt: ", options: { bold: true, color: C.pink } }, { text: "“Mi meta es cerrar 8 operaciones en 2027. Mi cliente es [tu público]. Calcula cuántas conversaciones necesito al mes y arma mi calendario de contenido.”", options: { color: C.white } }],
    { x: M + 0.35, y: 4.98, w: 11.2, h: 1.05, valign: "middle", fontSize: 16 });
  frase(s, "La IA no sabe lo que tú no sabes. No reemplaza tu criterio: lo multiplica.", 6.3, { fontSize: 18 });
  logoPie(s);
  s.addNotes("'Y aquí la IA se convierte en tu socia, con instrucciones claras.' [Explica Notion, Claude, Gemini.] [Baja el ritmo.] 'Pero ojo: la IA no sabe lo que tú no sabes. Si no hiciste los dos pasos de hace un momento, te da respuestas genéricas. Cuando sí los hiciste, de la mano de la IA se llega muy lejos. La IA no reemplaza tu criterio. Lo multiplica.' (Frase n.º 4.)");

  // 24 · 03 Organiza
  s = nueva("bg-a.jpg", "Ana Bello");
  texto(s, "03", { x: M, y: 1.0, w: 4.2, h: 1.9, fontFace: TIT, bold: true, fontSize: 130, color: C.pink });
  texto(s, "Organiza tus cuentas", { x: M, y: 2.95, w: 4.4, h: 1.4, fontFace: TIT, bold: true, fontSize: 40 });
  texto(s, "No hagas que tu cliente te busque. Hazle fácil encontrarte.", { x: M, y: 4.45, w: 4.1, h: 1.0, fontSize: 19, color: C.muted });
  [[I.rayo, "Respuestas rápidas", "Listas, para contestar a tiempo."], [I.ruta, "Una ruta clara", "WhatsApp, mensaje directo o enlace: clara y fácil."], [I.ubic, "Tu ubicación visible", "Dónde estás y dónde operas."]].forEach(([ic, t, d], i) => {
    const y = 1.15 + i * 1.45;
    tarjeta(s, 5.45, y, 7.13, 1.25);
    s.addShape(pres.shapes.OVAL, { x: 5.8, y: y + 0.27, w: 0.72, h: 0.72, fill: { color: C.redS }, line: { color: C.redS, width: 0 } });
    s.addImage({ data: ic, x: 5.97, y: y + 0.44, w: 0.38, h: 0.38 });
    texto(s, t, { x: 6.8, y: y + 0.2, w: 5.6, h: 0.45, fontFace: TIT, bold: true, fontSize: 21 });
    texto(s, d, { x: 6.8, y: y + 0.68, w: 5.6, h: 0.4, fontSize: 16, color: C.muted });
  });
  texto(s, "¿Cuántos han perdido un cliente por responder tarde?", { x: 5.45, y: 5.65, w: 7.13, h: 0.5, fontSize: 20, bold: true, color: C.pink });
  logoPie(s);
  s.addNotes("BLOQUE 3 · ORGANIZA TUS CUENTAS (5:45 a 6:35). 'Tercer paso: organiza tus cuentas. Imagínate que ya tienes a alguien interesado en tu propiedad. Entra a tu perfil… y no sabe cómo contactarte. Le escribes tarde. Lo perdiste.' [Lee los 3 puntos.] [Pregunta al público.] '¿Cuántos han perdido un cliente por responder tarde?' 'No hagas que tu cliente te busque. Hazle fácil encontrarte.'");

  // 25 · 04 Crea contenido · Margi
  s = nueva("bg-b.jpg", "Ana Bello");
  etiqueta(s, "04 · Crea contenido");
  titulo(s, "Con criterio, crear es anticiparse");
  s.addImage({ path: img("margi-junio.jpg"), x: M, y: 2.3, w: 2.95, h: 2.95 * 892 / 944 });
  s.addImage({ path: img("margi-noviembre.jpg"), x: 4.75, y: 2.3, w: 2.95, h: 2.95 });
  texto(s, "4 DE JUNIO", { x: M, y: 5.45, w: 2.95, h: 0.35, fontSize: 15, bold: true, color: C.pink, charSpacing: 3 });
  texto(s, "Entrevista: qué es el hub energético", { x: M, y: 5.8, w: 2.95, h: 0.6, fontSize: 14, color: C.muted });
  texto(s, "NOVIEMBRE", { x: 4.75, y: 5.45, w: 2.95, h: 0.35, fontSize: 15, bold: true, color: C.pink, charSpacing: 3 });
  texto(s, "Stand propio en la Expo Petrolera 2026", { x: 4.75, y: 5.8, w: 2.95, h: 0.6, fontSize: 14, color: C.muted });
  s.addImage({ data: I.flecha, x: 3.86, y: 3.45, w: 0.5, h: 0.5 });
  texto(s, "5 meses", { x: 3.65, y: 3.95, w: 0.95, h: 0.35, align: "center", fontSize: 12, bold: true, color: C.muted });
  tarjeta(s, 8.15, 2.15, 4.43, 3.15, { fill: C.redS, sombra: true });
  texto(s, "Ella no siguió la tendencia.", { x: 8.55, y: 2.5, w: 3.7, h: 0.9, fontFace: TIT, bold: true, fontSize: 22, color: "FFD3DE" });
  texto(s, "Se adelantó al mercado.", { x: 8.55, y: 3.4, w: 3.7, h: 1.2, fontFace: TIT, bold: true, fontSize: 32 });
  texto(s, "Información clara y reciente, estructurada con criterio.", { x: 8.55, y: 4.55, w: 3.7, h: 0.6, fontSize: 15, color: "FFE6EC" });
  logoPie(s);
  s.addNotes("BLOQUE 4 · CREA CONTENIDO (6:35 a 8:25). 'Y recién ahora, cuarto paso, viene la creación de contenido. Dos ejemplos reales.' EJEMPLO 1 (1:00): 'Margi me comentó sobre el hub energético: información clara, reciente y todavía poca gente hablando de eso. Le dije: ok, vamos a estructurarlo. Lo convertimos en una entrevista. Esa entrevista fue el 4 de junio. Y cinco meses después… la vimos en la Expo Petrolera 2026, con stand.' [Pausa.] 'Ella no siguió la tendencia. Se adelantó al mercado.'");

  // 26 · Cuenta propia
  s = nueva("bg-a.jpg", "Ana Bello");
  etiqueta(s, "Y lo simple también funciona");
  titulo(s, "No necesitas una producción de cine");
  s.addImage({ path: img("cuenta-ana.jpg"), x: M, y: 2.1, w: 3.6, h: 3.6 * 1303 / 1434 });
  [["30", "seguidores"], ["4 mil", "visualizaciones en 30 días"]].forEach(([n, t], i) => {
    tarjeta(s, 4.6, 2.1 + i * 2.0, 3.0, 1.85);
    texto(s, n, { x: 4.95, y: 2.3 + i * 2.0, w: 2.5, h: 0.9, fontFace: TIT, bold: true, fontSize: 48, color: C.pink });
    texto(s, t, { x: 4.95, y: 3.2 + i * 2.0, w: 2.5, h: 0.6, fontSize: 15, color: C.muted });
  });
  texto(s, "Brolls de 7 segundos", { x: 8.0, y: 2.1, w: 4.6, h: 0.6, fontFace: TIT, bold: true, fontSize: 28 });
  texto(s, "Yo haciendo mi trabajo. Documento lo que hago. Nada más.", { x: 8.0, y: 2.8, w: 4.5, h: 0.8, fontSize: 17, color: C.muted });
  ["Credibilidad", "Conexión", "Natural"].forEach((t, i) => pastilla(s, t, 8.0 + i * 1.55, 3.85, 1.45, 0.55, { size: 14 }));
  texto(s, "Funciona porque, antes de grabar, ya sabía quién soy, hacia dónde voy y qué quiero lograr.", { x: 8.0, y: 4.75, w: 4.5, h: 1.1, fontSize: 17 });
  frase(s, "Necesitas saber qué quieres decir.", 6.25, { color: C.pink, italic: false, bold: true });
  logoPie(s);
  s.addNotes("EJEMPLO 2: MI PROPIA CUENTA (0:50). 'Yo también estoy empezando. Tengo una cuenta aparte, donde trabajo mi marca personal, y ni siquiera la he dado a conocer. Tiene 30 seguidores y 4 mil visualizaciones. ¿Qué publico? Brolls de 7 segundos. Yo haciendo mi trabajo. Eso da credibilidad, da conexión y es natural. Funciona porque, antes de grabar, ya sabía quién soy, hacia dónde voy y qué quiero lograr.' 'No necesitas una producción de cine. Necesitas saber qué quieres decir.'");

  // 27 · 05 Publicidad
  s = nueva("bg-b.jpg", "Ana Bello");
  etiqueta(s, "05 · Publicidad, al final");
  titulo(s, "La publicidad va de última");
  ["Objetivo", "Público", "Identidad", "Planificación", "Organización", "Contenido", "Publicidad"].forEach((t, i) => {
    const w = 1.56, x = M + i * (w + 0.155), ult = i === 6;
    tarjeta(s, x, 2.25, w, 1.75, ult ? { fill: C.redS, sombra: true } : {});
    texto(s, String(i + 1), { x, y: 2.45, w, h: 0.5, align: "center", fontFace: TIT, bold: true, fontSize: 22, color: ult ? C.white : C.pink });
    texto(s, t, { x: x + 0.05, y: 3.1, w: w - 0.1, h: 0.5, align: "center", fontFace: TIT, bold: true, fontSize: 14 });
  });
  tarjeta(s, M, 4.35, 11.85, 1.45, { fill: "070F30" });
  texto(s, [{ text: "Si metes pauta a una cuenta desordenada, no pagas por clientes: ", options: {} }, { text: "pagas para que más gente vea el desorden.", options: { color: C.pink } }],
    { x: M + 0.45, y: 4.35, w: 11.0, h: 1.45, valign: "middle", fontFace: TIT, bold: true, fontSize: 22 });
  frase(s, "Sin base, es dinero perdido.", 6.2);
  logoPie(s);
  s.addNotes("BLOQUE 5 · PUBLICIDAD (8:25 a 8:55). 'Y ahora sí, el último paso: la publicidad. La publicidad amplifica lo que ya está bien hecho. Si metes pauta a una cuenta desordenada… no estás pagando por clientes: estás pagando para que más gente vea el desorden. Sin base, es dinero perdido. El orden es este: objetivo, público, identidad, planificación, organización, contenido. Y al final, publicidad.'");

  // 28 · Enunciado
  s = nueva("bg-c.jpg", "Ana Bello");
  enunciado(s, [{ t: "El 2027 no se gana" }, { t: "con más publicidad." }, { t: "Se gana con más orden.", rosa: true }], { size: 58 });
  s.addNotes("'El 2027 no se gana con más publicidad. Se gana con más orden.' (Frase n.º 5.)");

  // 29 · Pregunta final
  s = nueva("bg-c.jpg", "Ana Bello");
  etiqueta(s, "Una última pregunta", 1.0, 1.2);
  texto(s, "¿Qué versión de ti quieres que el mercado conozca en 2027?", { x: 1.0, y: 1.75, w: 11.3, h: 3.2, fontFace: TIT, bold: true, fontSize: 54, valign: "middle", lineSpacingMultiple: 1.05 });
  texto(s, "Porque esa versión empieza a construirse hoy.", { x: 1.0, y: 5.25, w: 11, h: 0.6, fontFace: TIT, bold: true, fontSize: 26, color: C.pink });
  s.addNotes("CIERRE (8:55 a 9:55). [Baja el ritmo y la voz. Da un paso al frente. Mira al público.] 'Quiero dejarles una pregunta.' [Pausa.] '¿Qué versión de ti quieres que el mercado conozca en 2027?' [Pausa de 3 segundos.] 'Porque esa versión empieza a construirse hoy.' [Silencio de 5 segundos. Mira a distintas zonas del público.] 'Esa respuesta se escribe. Por eso les dejo esta guía, para que empiecen hoy.'");

  // 30 · QR guía Ana
  s = nueva("bg-b.jpg", "Ana Bello");
  etiqueta(s, "Para que empieces hoy", M, 1.0);
  texto(s, [{ text: "Tu 2027", options: { breakLine: true } }, { text: "con estrategia", options: { color: C.pink } }], { x: M, y: 1.4, w: 5.8, h: 1.9, fontFace: TIT, bold: true, fontSize: 52, lineSpacingMultiple: 1.0 });
  texto(s, "Guía de planificación · 12 páginas para escribir: tu meta, tu cliente ideal, tu escalera, tu calendario y los prompts listos para la IA.", { x: M, y: 3.5, w: 5.6, h: 1.2, fontSize: 18, color: C.muted });
  tarjeta(s, M, 4.95, 5.6, 1.15, { fill: "1E2E78" });
  texto(s, [{ text: "Esta semana: ", options: { bold: true, color: C.pink } }, { text: "completa los pasos 1 y 2.", options: { bold: true } }], { x: M + 0.35, y: 4.95, w: 5.0, h: 1.15, valign: "middle", fontSize: 20 });
  s.addImage({ path: img("portada-guia-ana-01.jpg"), x: 6.85, y: 1.45, w: 2.55, h: 3.6, sizing: { type: "cover", w: 2.55, h: 3.6 }, shadow: { type: "outer", color: "000000", opacity: 0.45, blur: 16, offset: 8, angle: 90 } });
  qrCard(s, "qr-guia-ana.png", 9.85, 1.45, 2.75, "Escanea y descárgala", "PDF gratis");
  s.addNotes("'Escaneen, descárguenla y esta semana completen los pasos 1 y 2.' Deja la lámina 30–45 segundos para que todos escaneen.");

  // 31 · QR workshop
  s = nueva("bg-a.jpg", "Cierre");
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: M, y: 1.0, w: 4.15, h: 0.55, rectRadius: 0.27, fill: { color: C.white, transparency: 90 }, line: { color: C.white, transparency: 75, width: 1 } });
  s.addShape(pres.shapes.OVAL, { x: M + 0.25, y: 1.19, w: 0.17, h: 0.17, fill: { color: C.red }, line: { color: C.red, width: 0 } });
  texto(s, "Workshop en vivo por Zoom", { x: M + 0.55, y: 1.0, w: 3.6, h: 0.55, valign: "middle", fontSize: 16, bold: true });
  texto(s, [{ text: "Cierra el año con un", options: { breakLine: true } }, { text: "sistema para", options: { breakLine: true } }, { text: "vender más", options: { color: C.pink } }],
    { x: M, y: 1.8, w: 7.6, h: 2.7, fontFace: TIT, bold: true, fontSize: 48, lineSpacingMultiple: 1.02 });
  [["FECHAS", "15 y 16 de dic."], ["HORARIO (VE)", "5 a 7 pm"], ["INVERSIÓN", "$9,99"]].forEach(([k, v], i) => {
    const anchos = [2.55, 2.05, 2.1], x = M + anchos.slice(0, i).reduce((a, b) => a + b + 0.2, 0), w = anchos[i];
    tarjeta(s, x, 4.75, w, 1.25, i === 2 ? { fill: C.redS } : {});
    texto(s, k, { x: x + 0.25, y: 4.95, w: w - 0.4, h: 0.3, fontSize: 12, bold: true, color: i === 2 ? "FFD3DE" : C.dim, charSpacing: 3 });
    texto(s, v, { x: x + 0.25, y: 5.3, w: w - 0.3, h: 0.55, fontFace: TIT, bold: true, fontSize: 23 });
  });
  qrCard(s, "qr-workshop.png", 9.15, 1.0, 3.45, "Escanea y reserva tu cupo", "Apunta la cámara de tu teléfono");
  s.addNotes("'Y si quieren hacerlo de la mano de nosotras, nos vemos en el workshop “Cierra el año con un sistema para vender más”, el 15 y 16 de diciembre, de 5 a 7 pm por Zoom.' [Sonríe.] Deja la lámina al menos 45 segundos. OJO: el guion decía 'Empieza el año facturando: 2027 con estrategia'; la landing y la publicidad usan 'Cierra el año con un sistema para vender más'. Usen el mismo nombre que la página para no confundir.");

  // 32 · Cierre
  s = nueva("foto-p23.jpg", "Cierre");
  s.addImage({ path: img("logo-blanco.png"), x: 7.15, y: 0.9, w: 2.0, h: 0.96 });
  s.addShape(pres.shapes.LINE, { x: 9.45, y: 0.98, w: 0, h: 0.8, line: { color: C.white, transparency: 60, width: 1 } });
  logoFarro(s, 9.7, 0.83, 1.65);
  texto(s, "Gracias, Farro.", { x: 7.15, y: 2.15, w: 5.6, h: 1.1, fontFace: TIT, bold: true, fontSize: 52 });
  texto(s, "Vamos por un 2027 con estrategia.", { x: 7.15, y: 3.2, w: 5.8, h: 0.75, fontFace: TIT, bold: true, fontSize: 22, color: C.pink });
  texto(s, "Formación · Asesoría · Mentoría para asesores y oficinas inmobiliarias.", { x: 7.15, y: 4.15, w: 5.4, h: 0.8, fontSize: 17, color: C.muted });
  tarjeta(s, 7.15, 5.05, 1.6, 1.6, { fill: C.white });
  s.addImage({ path: img("qr-instagram.png"), x: 7.27, y: 5.17, w: 1.36, h: 1.36 });
  texto(s, "@realads.ve", { x: 9.0, y: 5.3, w: 3.6, h: 0.55, fontFace: TIT, bold: true, fontSize: 26 });
  texto(s, "Escanea y síguenos · Estamos aquí toda la noche", { x: 9.0, y: 5.9, w: 3.6, h: 0.6, fontSize: 14, color: C.muted });
  s.addNotes("'Gracias, Farro. Vamos por un 2027 con estrategia.' Las dos al frente. Recuerden: siguen disponibles toda la noche.");

  await pres.writeFile({ fileName: OUT });
  console.log("listo:", OUT);
})();
