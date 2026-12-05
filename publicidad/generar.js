/**
 * GENERADOR DE PIEZAS PARA PUBLICIDAD
 * ---------------------------------------------------------------
 * Dibuja el carrusel, los anuncios y las historias con los colores,
 * fuentes y fotos de la marca, y los guarda como JPG en esta carpeta.
 *
 * Uso (desde la raíz del proyecto):  node publicidad/generar.js
 * Para cambiar un texto: edita el objeto PIEZAS más abajo y vuelve a correrlo.
 */
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const DIR = __dirname;
const SALIDA = path.join(DIR, "piezas");

/* ---------- Íconos (SVG, para no depender de emojis) ---------- */
const ico = {
  casa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
  corazon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  comentario: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.5 7.4L3 20.5l1.6-5.2A8.4 8.4 0 1 1 21 11.5z"/></svg>',
  enviar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  equis: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  flecha: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  abajo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  bandeja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/></svg>',
};

/* ---------- Bloques que se repiten ---------- */
const logo = '<img class="logo" src="../public/brand/logo-blanco.png" alt="">';
const contador = (n) => `<div class="contador">${n}/7</div>`;

const info = `
  <div class="info">
    <div class="dato"><small>Fechas</small><b>15 y 16 de dic.</b><span>5 a 7 pm (VE)</span></div>
    <div class="dato"><small>Modalidad</small><b>En vivo</b><span>por Zoom</span></div>
    <div class="dato precio"><small>Inversión</small><b><s>$27</s> $9,99</b><span>o reserva con 50%</span></div>
  </div>`;

const cta = (texto = "Reserva tu cupo") => `<div class="cta">${texto} <i>${ico.flecha}</i></div>`;

/** Publicación de Instagram "sin respuesta" (dibujada, sin datos de nadie) */
const post = (titulo, me, com, clase = "") => `
  <div class="post ${clase}">
    <div class="post-img"><i>${ico.casa}</i><span>SE VENDE</span></div>
    <p>${titulo}</p>
    <div class="post-acc"><span><i>${ico.corazon}</i>${me}</span><span class="cero"><i>${ico.comentario}</i>${com}</span><span><i>${ico.enviar}</i></span></div>
  </div>`;

const notificacion = `
  <div class="notif"><i>${ico.bandeja}</i><div><b>Mensajes</b><span>0 nuevos</span></div></div>`;

/* ---------- Contenido de cada pieza ---------- */
const PIEZAS = [
  /* ======== CARRUSEL (1080 × 1350) ======== */
  {
    archivo: "carrusel-1", formato: "feed",
    html: `
      <header>${logo}${contador(1)}</header>
      <div class="chip"><em></em>Para asesores inmobiliarios</div>
      <h1 class="xl">Publicas todos<br>los días…<br><span class="rosa">y nadie te escribe.</span></h1>
      <div class="escena">
        ${post("Apartamento en venta. Info al DM.", 9, 0, "inclinado")}
        ${notificacion}
      </div>
      <footer>
        <p class="sub">No te faltan ganas.<br><b>Te falta estrategia.</b></p>
        <div class="desliza">Desliza <i>${ico.flecha}</i></div>
      </footer>`,
  },
  {
    archivo: "carrusel-2", formato: "feed",
    html: `
      <header>${logo}${contador(2)}</header>
      <main><h2>Foto de la propiedad.<br>Precio.<br>“Info al DM”.</h2>
      <div class="fila-posts">
        ${post("Casa en venta", 6, 0)}
        ${post("Oportunidad", 11, 0)}
        ${post("Precio por DM", 4, 0)}
      </div>
      <h1 class="lg">…y <span class="rosa">silencio.</span></h1></main>
      <footer><p class="sub">No es falta de ganas ni de talento.<br><b>Es que nadie te enseñó a hacerlo con un sistema.</b></p></footer>`,
  },
  {
    archivo: "carrusel-3", formato: "feed",
    html: `
      <header>${logo}${contador(3)}</header>
      <main><div class="etiqueta">El error más común</div>
      <h1 class="lg">Publicar <span class="rosa">sin un sistema.</span></h1>
      <ul class="lista mala">
        <li><i>${ico.equis}</i><div><b>Publicas por publicar</b><span>sin saber a quién le hablas ni qué quieres lograr.</span></div></li>
        <li><i>${ico.equis}</i><div><b>La gente no te recuerda</b><span>porque tu contenido se parece al de todos.</span></div></li>
        <li><i>${ico.equis}</i><div><b>Dependes de la suerte</b><span>y de los referidos para cerrar el mes.</span></div></li>
      </ul></main>
      <footer><p class="sub">Si te identificas, <b>no es tu culpa: le pasa a la mayoría.</b></p></footer>`,
  },
  {
    archivo: "carrusel-4", formato: "feed",
    html: `
      <header>${logo}${contador(4)}</header>
      <main><div class="etiqueta">La solución</div>
      <h1 class="lg">Un sistema que <span class="rosa">trabaja por ti.</span></h1>
      <div class="flujo">
        <div class="paso"><em>1</em><div><b>Marca personal</b><span>Que te reconozcan como referente.</span></div></div>
        <i class="entre">${ico.abajo}</i>
        <div class="paso"><em>2</em><div><b>Contenido estratégico</b><span>Que la gente quiera seguirte.</span></div></div>
        <i class="entre">${ico.abajo}</i>
        <div class="paso"><em>3</em><div><b>Embudo de ventas</b><span>Que tus seguidores se vuelvan clientes.</span></div></div>
        <i class="entre">${ico.abajo}</i>
        <div class="resultado">Más conversaciones. Más cierres.</div>
      </div></main>`,
  },
  {
    archivo: "carrusel-5", formato: "feed",
    html: `
      <header>${logo}${contador(5)}</header>
      <main><div class="etiqueta">Workshop en vivo · 2 días</div>
      <h1 class="lg">En 2 días<br><span class="rosa">aprenderás a:</span></h1>
      <ul class="lista buena">
        <li><i>${ico.check}</i><div><b>Posicionar tu marca personal</b><span>como referente en tu mercado.</span></div></li>
        <li><i>${ico.check}</i><div><b>Crear contenido estratégico</b><span>que la gente realmente quiere seguir.</span></div></li>
        <li><i>${ico.check}</i><div><b>Armar un embudo de ventas</b><span>predecible, que multiplique tus cierres.</span></div></li>
        <li><i>${ico.check}</i><div><b>Planificar tus metas</b><span>para saber qué hacer cada semana.</span></div></li>
        <li><i>${ico.check}</i><div><b>Usar la IA a tu favor</b><span>sin pasar horas pensando qué publicar.</span></div></li>
      </ul></main>`,
  },
  {
    archivo: "carrusel-6", formato: "feed",
    html: `
      <header>${logo}${contador(6)}</header>
      <div class="etiqueta">Quiénes te enseñan</div>
      <div class="foto-equipo"><img src="../public/fotos/equipo-horizontal.webp" alt=""></div>
      <div class="nombres">
        <div><b>Ana Bello</b><span>Marca personal y planificación</span></div>
        <div><b>Andrea Isabella López</b><span>Estratega en Marketing Inmobiliario</span></div>
      </div>
      <div class="cifras">
        <div><b>1ª</b><span>agencia de marketing inmobiliario de Venezuela</span></div>
        <div><b>6</b><span>años en el sector inmobiliario</span></div>
        <div><b>+200</b><span>asesores formados</span></div>
      </div>`,
  },
  {
    archivo: "carrusel-7", formato: "feed",
    html: `
      <header>${logo}${contador(7)}</header>
      <main><div class="chip"><em></em>Workshop en vivo por Zoom</div>
      <h1 class="lg">Cierra el año con un sistema para <span class="rosa nowrap">vender más</span></h1>
      <div class="incluye">
        <span>Grabación por 72 h</span><span>Guías exclusivas</span><span>Prompts de IA</span><span>Comunidad</span><span>Acompañamiento</span>
      </div></main>
      ${info}
      ${cta("Reserva tu cupo · enlace en la bio")}`,
  },

  /* ======== ANUNCIOS DE UNA IMAGEN (feed 1080 × 1350 y historia 1080 × 1920) ======== */
  ...["feed", "historia"].flatMap((formato) => [
    {
      archivo: `anuncio-A-${formato}`, formato,
      html: `
        <header>${logo}</header>
        <div class="chip"><em></em>Para asesores inmobiliarios</div>
        <h1 class="xl">Publicas todos<br>los días…<br><span class="rosa">y nadie te escribe.</span></h1>
        <p class="sub arriba">No te faltan ganas. <b>Te falta estrategia.</b></p>
        <div class="escena">
          ${post("Apartamento en venta. Info al DM.", 9, 0, "inclinado")}
          ${notificacion}
        </div>
        <footer class="columna">${info}${cta()}</footer>`,
    },
    {
      archivo: `anuncio-B-${formato}`, formato,
      html: `
        <header>${logo}</header>
        <h1 class="xl">No te faltan propiedades.<br><span class="rosa">Te falta un sistema.</span></h1>
        <div class="dividido">
          <div class="pilares">
            <div><em>1</em>Marca personal</div>
            <div><em>2</em>Contenido estratégico</div>
            <div><em>3</em>Embudo de ventas</div>
            <p>Te lo enseñamos en <b>2 días</b>, en vivo y paso a paso.</p>
          </div>
          <div class="foto-vertical"><img src="../public/fotos/equipo-sonriendo.webp" alt=""></div>
        </div>
        <footer class="columna">${info}${cta()}</footer>`,
    },
    {
      archivo: `anuncio-C-${formato}`, formato,
      html: `
        <header>${logo}</header>
        <div class="chip"><em></em>15 y 16 de dic. · En vivo por Zoom</div>
        <div class="bloque-precio">
          <s>$27</s>
          <div class="precio-xl">$9,99</div>
          <h1 class="lg">Menos que un almuerzo.</h1>
          <p class="sub">Puede cambiar cómo empiezas tu 2027.</p>
        </div>
        <ul class="lista buena compacta">
          <li><i>${ico.check}</i><div><b>2 días en vivo:</b> marca personal, contenido y embudo de ventas</div></li>
          <li><i>${ico.check}</i><div><b>Grabación por 72 h</b>, guías y prompts de IA</div></li>
          <li><i>${ico.check}</i><div><b>Comunidad y acompañamiento</b> después del workshop</div></li>
        </ul>
        <footer class="columna">
          ${cta()}
          <p class="nota-cta">5 a 7 pm (VE) · Puedes reservar con el 50%</p>
        </footer>`,
    },
  ]),

  /* ======== HISTORIA DE URGENCIA (12 al 14 de diciembre) ======== */
  {
    archivo: "historia-D-urgencia", formato: "historia",
    html: `
      <header>${logo}</header>
      <div class="chip"><em></em>Cupos limitados</div>
      <h1 class="lg">Mientras otros se van de vacaciones,<br><span class="rosa">los que lideran ya planifican enero.</span></h1>
      <div class="foto-fondo"><img src="../public/fotos/equipo-formal.webp" alt=""></div>
      <footer class="columna">
        <p class="sub centro">Empieza el 2027 <b>facturando.</b></p>
        ${info}${cta()}
      </footer>`,
  },
];

/* ---------- Estilos ---------- */
const css = `
@font-face{font-family:Inter;src:url(fuentes/inter.woff2) format("woff2");font-weight:100 900}
@font-face{font-family:Montserrat;src:url(fuentes/montserrat.woff2) format("woff2");font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Inter,sans-serif;color:#fff;overflow:hidden;position:relative;display:flex;flex-direction:column;
  background:radial-gradient(900px 600px at 0% 0%,rgba(239,6,67,.32),transparent 65%),radial-gradient(800px 700px at 100% 100%,rgba(239,6,67,.2),transparent 60%),linear-gradient(165deg,#0a1540,#0f1f57 55%,#0a1540)}
body::before{content:"";position:absolute;inset:0;z-index:-1;background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);background-size:54px 54px;-webkit-mask-image:radial-gradient(ellipse at 40% 35%,#000 15%,transparent 75%)}
body.feed{width:1080px;height:1350px;padding:64px 72px 72px}
body.historia{width:1080px;height:1920px;padding:230px 76px 330px}
header{display:flex;align-items:center;justify-content:space-between;margin-bottom:44px}
.logo{height:78px}
.contador{font-weight:700;font-size:26px;color:rgba(255,255,255,.7);padding:10px 20px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.06)}
.chip{align-self:flex-start;display:inline-flex;align-items:center;gap:14px;padding:12px 24px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);font-weight:600;font-size:27px;margin-bottom:30px}
.chip em{width:13px;height:13px;border-radius:50%;background:#ef0643;box-shadow:0 0 0 6px rgba(239,6,67,.25)}
.etiqueta{font-weight:700;font-size:26px;letter-spacing:3px;text-transform:uppercase;color:#ff8fab;margin-bottom:18px}
h1,h2{font-family:Montserrat,sans-serif;font-weight:800;letter-spacing:-1.5px}
h1.xl{font-size:88px;line-height:1.04}
h1.lg{font-size:76px;line-height:1.07}
h2{font-size:58px;line-height:1.15;color:rgba(255,255,255,.88)}
.historia h1.xl{font-size:96px}.historia h1.lg{font-size:84px}
.rosa{background:linear-gradient(90deg,#ff4d7a,#ff8fab);-webkit-background-clip:text;color:transparent}
.nowrap{white-space:nowrap}
.sub{font-size:36px;line-height:1.3;color:rgba(255,255,255,.78)}.sub b{color:#fff}
.sub.arriba{margin-top:26px}.sub.centro{text-align:center}
footer{margin-top:auto;display:flex;align-items:flex-end;justify-content:space-between;gap:24px}
footer.columna{flex-direction:column;align-items:stretch;gap:22px}
.desliza{display:flex;align-items:center;gap:12px;font-weight:700;font-size:30px;padding:18px 30px;border-radius:99px;background:#d10439;box-shadow:0 14px 34px rgba(209,4,57,.45);white-space:nowrap}
.desliza i,.cta i{width:34px;height:34px;display:block}
/* Escena: publicación sin respuesta */
.escena{position:relative;flex:1;display:flex;align-items:center;justify-content:center;min-height:0}
.post{width:330px;background:#fff;color:#0f1f57;border-radius:26px;padding:16px;box-shadow:0 30px 60px rgba(0,0,0,.35)}
.post.inclinado{width:420px;transform:rotate(-4deg)}
.post-img{position:relative;aspect-ratio:1/0.8;border-radius:16px;background:linear-gradient(150deg,#dbe3f0,#a9b6cc);display:grid;place-items:center;color:#fff}
.post-img i{width:42%;display:block}
.post-img span{position:absolute;top:14px;left:14px;background:#0f1f57;color:#fff;font-weight:800;font-size:18px;letter-spacing:1px;padding:6px 12px;border-radius:8px}
.post p{font-weight:600;font-size:24px;margin:14px 4px 10px;line-height:1.25}
.post-acc{display:flex;gap:22px;padding:0 4px 4px;font-weight:700;font-size:22px;color:#55608a}
.post-acc span{display:flex;align-items:center;gap:7px}.post-acc i{width:28px;height:28px;display:block}
.post-acc .cero{color:#d10439}
.notif{position:absolute;right:40px;top:16%;display:flex;align-items:center;gap:18px;padding:22px 28px;border-radius:24px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);backdrop-filter:blur(14px);box-shadow:0 20px 40px rgba(0,0,0,.3);transform:rotate(3deg)}
.notif i{width:46px;height:46px;display:block;color:#ff8fab}
.notif b{display:block;font-size:26px}.notif span{font-size:24px;color:rgba(255,255,255,.75)}
.historia .notif{top:8%}
.fila-posts{display:flex;gap:22px;margin:46px 0}
.fila-posts .post{flex:1;width:auto;padding:12px}.fila-posts .post p{font-size:20px;margin:10px 2px 8px}
.fila-posts .post-acc{font-size:19px;gap:14px}.fila-posts .post-acc i{width:22px;height:22px}
/* Listas */
.lista{list-style:none;display:flex;flex-direction:column;gap:22px;margin-top:40px}
.lista li{display:flex;gap:24px;align-items:flex-start;padding:24px 28px;border-radius:24px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14)}
.lista li>i{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;padding:12px}
.lista.mala li>i{background:rgba(239,6,67,.2);color:#ff6b8f}
.lista.buena li>i{background:#d10439;color:#fff}
.lista b{display:block;font-size:34px;font-family:Montserrat,sans-serif;font-weight:800;letter-spacing:-.5px}
.lista span{display:block;font-size:28px;color:rgba(255,255,255,.75);margin-top:4px;line-height:1.3}
.lista.compacta{gap:16px;margin-top:34px}.lista.compacta li{padding:20px 24px;align-items:center;font-size:28px;line-height:1.3;color:rgba(255,255,255,.85)}
.lista.compacta b{display:inline;font-size:28px;font-family:Inter;font-weight:700;letter-spacing:0;color:#fff}
.lista.compacta li>i{width:44px;height:44px;padding:10px}
/* Flujo del sistema */
.flujo{display:flex;flex-direction:column;align-items:stretch;margin-top:44px;gap:10px}
.paso{display:flex;gap:26px;align-items:center;padding:26px 30px;border-radius:26px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16)}
.paso em{flex:none;width:72px;height:72px;border-radius:20px;display:grid;place-items:center;font-style:normal;font-family:Montserrat;font-weight:800;font-size:40px;background:linear-gradient(135deg,#ef0643,#ff6b8f)}
.paso b{display:block;font-family:Montserrat;font-weight:800;font-size:38px}.paso span{font-size:28px;color:rgba(255,255,255,.75)}
.entre{width:40px;height:40px;display:block;align-self:center;color:#ff8fab}
.resultado{align-self:center;font-family:Montserrat;font-weight:800;font-size:38px;padding:22px 40px;border-radius:99px;background:#fff;color:#0f1f57}
/* Equipo */
.foto-equipo{border-radius:30px;overflow:hidden;border:1px solid rgba(255,255,255,.2);height:520px;box-shadow:0 30px 60px rgba(0,0,0,.3)}
.foto-equipo img,.foto-vertical img,.foto-fondo img{width:100%;height:100%;object-fit:cover;display:block}
.nombres{display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:28px}
.nombres b{display:block;font-family:Montserrat;font-weight:800;font-size:34px}.nombres span{font-size:25px;color:rgba(255,255,255,.75)}
.nombres div:last-child{text-align:right}
.cifras{margin-top:auto;display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.cifras div{padding:26px 22px;border-radius:24px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16)}
.cifras b{display:block;font-family:Montserrat;font-weight:800;font-size:60px;color:#ff6b8f;line-height:1}
.cifras span{display:block;margin-top:10px;font-size:23px;line-height:1.3;color:rgba(255,255,255,.8)}
/* Cierre / información */
.incluye{display:flex;flex-wrap:wrap;gap:14px;margin-top:40px}
.incluye span{font-weight:600;font-size:26px;padding:12px 22px;border-radius:99px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18)}
.info{display:grid;grid-template-columns:1fr 1fr 1.15fr;gap:16px;margin-top:auto}
footer .info{margin-top:0}
.dato{padding:22px 24px;border-radius:24px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16)}
.dato small{display:block;font-size:19px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,.6)}
.dato b{display:block;font-family:Montserrat;font-weight:800;font-size:33px;margin-top:6px;white-space:nowrap}
.dato span{display:block;font-size:22px;color:rgba(255,255,255,.72);margin-top:2px}
.dato s{color:rgba(255,255,255,.5);font-size:26px;text-decoration-color:#ef0643;text-decoration-thickness:3px}
.precio{background:rgba(239,6,67,.16);border-color:rgba(255,107,143,.45)}
.cta{display:flex;align-items:center;justify-content:center;gap:16px;margin-top:22px;padding:30px;border-radius:26px;background:#d10439;font-family:Montserrat;font-weight:800;font-size:40px;box-shadow:0 18px 40px rgba(209,4,57,.45)}
footer .cta{margin-top:0}
/* Anuncio B */
.dividido{flex:1;display:grid;grid-template-columns:1fr 1fr;gap:30px;margin:44px 0;min-height:0}
.pilares{display:flex;flex-direction:column;gap:18px;justify-content:center}
.pilares div{display:flex;align-items:center;gap:18px;padding:22px 24px;border-radius:22px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.16);font-family:Montserrat;font-weight:800;font-size:30px;line-height:1.15}
.pilares em{flex:none;width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font-style:normal;font-size:30px;background:linear-gradient(135deg,#ef0643,#ff6b8f)}
.pilares p{font-size:28px;line-height:1.35;color:rgba(255,255,255,.8);margin-top:6px}.pilares p b{color:#fff}
.foto-vertical{border-radius:30px;overflow:hidden;border:1px solid rgba(255,255,255,.2);box-shadow:0 30px 60px rgba(0,0,0,.35)}
.foto-vertical img{object-position:50% 15%}
/* Anuncio C */
.bloque-precio{margin-top:10px}
.bloque-precio>s{font-family:Montserrat;font-weight:800;font-size:64px;color:rgba(255,255,255,.5);text-decoration-color:#ef0643;text-decoration-thickness:6px}
.precio-xl{font-family:Montserrat;font-weight:800;font-size:250px;line-height:.95;letter-spacing:-8px;background:linear-gradient(90deg,#ff4d7a,#ff8fab);-webkit-background-clip:text;color:transparent;margin:4px 0 18px}
.historia .precio-xl{font-size:300px}
.bloque-precio .sub{margin-top:14px}
.fechas-linea{text-align:center;font-weight:600;font-size:28px;color:rgba(255,255,255,.85);padding:20px;border-radius:20px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.14)}
/* Historia D */
.foto-fondo{flex:1;margin:44px 0;border-radius:32px;overflow:hidden;border:1px solid rgba(255,255,255,.2);min-height:0;box-shadow:0 30px 60px rgba(0,0,0,.35)}
.foto-fondo img{object-position:50% 20%}
/* Ajustes de historia: más aire vertical */
.historia .escena{min-height:560px}
.historia .post.inclinado{width:500px}
.historia .dividido{grid-template-columns:1fr 1.05fr}
.historia .lista.compacta{margin-top:50px}

main{flex:1;display:flex;flex-direction:column;justify-content:center;min-height:0;padding-bottom:24px}
main .lista{gap:28px}main .lista li{padding:30px 32px}
main .lista b{font-size:38px}main .lista span{font-size:30px}
main .flujo{gap:14px}main .paso{padding:30px 34px}
main h2{font-size:64px}
main .fila-posts{margin:54px 0}
main h1.lg{font-size:82px}
main .incluye span{font-size:28px}
.carrusel-2 main h1.lg{font-size:120px}
.feed .escena .post.inclinado{width:330px}
.feed .sub.arriba{margin-top:18px}
.feed .escena{padding-top:20px}
.nota-cta{text-align:center;font-size:26px;color:rgba(255,255,255,.75);margin-top:-6px}
.feed .precio-xl{font-size:220px}
.feed .bloque-precio>s{font-size:54px}
.foto-fondo img{object-position:50% 42%}
.carrusel-5 main h1.lg{font-size:74px}
.carrusel-5 main .lista{gap:18px;margin-top:34px}.carrusel-5 main .lista li{padding:24px 30px}
.carrusel-6 .foto-equipo{height:600px}
.anuncio-A-feed .post.inclinado{width:270px}.anuncio-A-feed .post p{font-size:20px}
.anuncio-A-feed .escena{padding:10px 0 24px}
`;

/* ---------- Dibujar ---------- */
(async () => {
  fs.mkdirSync(SALIDA, { recursive: true });
  const solo = process.argv[2]; // opcional: nombre de una pieza
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage();
  const tmp = path.join(DIR, "_pieza.html");
  for (const p of PIEZAS.filter((x) => !solo || x.archivo === solo)) {
    const alto = p.formato === "historia" ? 1920 : 1350;
    await pagina.setViewportSize({ width: 1080, height: alto });
    fs.writeFileSync(tmp, `<!doctype html><html lang="es"><head><meta charset="utf-8"><style>${css}</style></head><body class="${p.formato} ${p.archivo}">${p.html}</body></html>`);
    await pagina.goto("file://" + tmp);
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.waitForTimeout(150);
    // Aviso si algo se sale de la pieza
    const desborde = await pagina.evaluate(() => document.body.scrollHeight > innerHeight + 1 || document.body.scrollWidth > innerWidth + 1);
    await pagina.screenshot({ path: path.join(SALIDA, `${p.archivo}.jpg`), type: "jpeg", quality: 92 });
    console.log(`${p.archivo}.jpg${desborde ? "  ⚠ el contenido no cabe" : ""}`);
  }
  fs.rmSync(tmp, { force: true });
  await navegador.close();
})();
