import Image from "next/image";
import { workshop } from "@/content/workshop";
import { asset } from "@/lib/asset";
import { enlaceWhatsApp, limpiarTelefono, rellenar } from "@/lib/whatsapp";
import { BotonReservar, ReservaProvider, type Opcion, type OpcionReserva } from "@/components/Reserva";
import { CuentaRegresiva } from "@/components/CuentaRegresiva";
import { Inclinar } from "@/components/Inclinar";
import { CalendarIcon, ClockIcon, VideoIcon } from "@/components/icons";
import { Aprenderas, Cierre, Equipo, ParaTi, Pie, Preguntas, Recibes, Resultados } from "@/components/Secciones";
import { RevelarAlBajar } from "@/components/RevelarAlBajar";
import { MenuSecciones } from "@/components/MenuSecciones";

/* --------------------------------------------------------------
 * Todo esto se calcula al construir la página (no en el navegador)
 * -------------------------------------------------------------- */
// Si existe la variable WHATSAPP_PHONE (GitHub Actions o .env.local), tiene prioridad.
const telefono = process.env.WHATSAPP_PHONE || workshop.whatsapp;
const { precioUSD, precioAntesUSD, fechaLimiteSaldo, ofertaTexto } = workshop.pago;

/** 9.99 -> "$9,99" · 27 -> "$27" */
const dolares = (n: number) =>
  Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2).replace(".", ",")}`;

const mitad = Math.ceil((precioUSD / 2) * 100) / 100; // redondea hacia arriba al centavo

const valores = (monto: string) => ({ nombre: workshop.nombre, fechas: workshop.fechas.texto, monto });

const opciones: Record<Opcion, OpcionReserva> = {
  completo: {
    titulo: "Pago completo",
    monto: dolares(precioUSD),
    montoAntes: precioAntesUSD !== null ? dolares(precioAntesUSD) : undefined,
    nota: `${ofertaTexto}. Asegura tu cupo con un solo pago.`,
    whatsappHref: enlaceWhatsApp(telefono, rellenar(workshop.mensajes.completo, valores(dolares(precioUSD)))),
  },
  mitad: {
    titulo: "Reserva con el 50%",
    monto: dolares(mitad),
    nota: `El otro 50% (${dolares(precioUSD - mitad)}) se paga antes del ${fechaLimiteSaldo}.`,
    whatsappHref: enlaceWhatsApp(telefono, rellenar(workshop.mensajes.mitad, valores(dolares(mitad)))),
  },
};

/** Enlace de WhatsApp general (pie de página), para consultas */
const whatsappConsulta = enlaceWhatsApp(
  telefono,
  rellenar('Hola, tengo una pregunta sobre el workshop "{nombre}" ({fechas}).', valores("")),
);

const retraso = (ms: number) => ({ "--retraso": `${ms}ms` }) as React.CSSProperties;

/** Divide el título para pintar con degradado la parte resaltada */
function Titulo() {
  const { titulo, tituloResaltado } = workshop;
  const i = titulo.indexOf(tituloResaltado);
  if (i < 0) return <>{titulo}</>;
  return (
    <>
      {titulo.slice(0, i)}
      <span className="texto-degradado whitespace-nowrap">{tituloResaltado}</span>
      {titulo.slice(i + tituloResaltado.length)}
    </>
  );
}

function Precio({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 ${className}`}>
      {precioAntesUSD !== null && (
        <span className="text-lg font-semibold text-white/60 line-through decoration-red decoration-2">
          <span className="sr-only">Antes </span>
          {dolares(precioAntesUSD)}
        </span>
      )}
      <span className="font-display text-2xl font-extrabold text-white min-[380px]:text-3xl sm:text-4xl">
        <span className="sr-only">Ahora </span>
        {dolares(precioUSD)}
      </span>
      <span className="latido rounded-full bg-red-strong px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">
        {ofertaTexto}
      </span>
    </div>
  );
}

export default function Home() {
  const f = workshop.fechas;
  const foto = workshop.fotos.hero;

  return (
    <ReservaProvider
      opciones={opciones}
      metodos={workshop.pago.metodos.map((m) => ({ ...m, datos: [...m.datos] }))}
      notaBolivares={workshop.pago.notaBolivares}
      telefono={limpiarTelefono(telefono)}
    >
      {/* Enlace oculto para quien navega con teclado: aparece al presionar Tab */}
      <a
        href="#inicio"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy focus:outline-3 focus:outline-red-strong"
      >
        Saltar al contenido
      </a>

      {/* ---------------- Encabezado (vidrio) ---------------- */}
      <header className="fixed inset-x-0 top-0 z-30 border-b border-white/10 bg-navy-dark/85 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:h-20">
          <a href="#inicio" aria-label="Real ADS, ir al inicio" className="block rounded-md py-1 focus-visible:outline-3 focus-visible:outline-white">
            <Image src={asset("/brand/logo-blanco.png")} alt="Real ADS Marketing Inmobiliario" width={600} height={289} priority className="h-9 w-auto lg:h-14" />
          </a>
          <MenuSecciones items={workshop.menu} variante="escritorio" />
          <BotonReservar opcion="completo" className="btn btn-primary btn-brillo min-h-11 px-4 text-sm">
            Reservar
          </BotonReservar>
        </div>
        {/* Barra de botones para moverse por la página (celular y tablet) */}
        <MenuSecciones items={workshop.menu} variante="movil" />
      </header>

      <main id="inicio" tabIndex={-1} className="outline-none">
        {/* ---------------- Hero ---------------- */}
        <section className="hero-fondo relative isolate overflow-hidden text-white" aria-labelledby="titulo-principal">
          {/* Fondo: rejilla + luces de colores en movimiento */}
          <div aria-hidden="true" className="hero-rejilla absolute inset-0 -z-10" />
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="luz -top-24 -left-24 size-80 bg-red" />
            <div className="luz top-1/3 -right-32 size-96 bg-[#3b5bdb]" style={{ animationDelay: "-5s" }} />
            <div className="luz -bottom-32 left-1/4 size-72 bg-red/70" style={{ animationDelay: "-9s" }} />
          </div>

          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-[6.5rem] pb-16 min-[380px]:pt-[6.75rem] sm:px-6 sm:pt-32 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:pt-28 lg:pb-20">
            {/* ---- Columna de texto ---- */}
            <div>
              <p className="aparecer glass hidden items-center min-[380px]:inline-flex gap-2 rounded-full px-3 py-1.5 text-xs font-semibold sm:text-sm">
                <span className="latido size-2 rounded-full bg-red" aria-hidden="true" />
                {workshop.etiqueta}
              </p>

              <h1
                id="titulo-principal"
                className="aparecer mt-3 font-display text-[1.6rem] leading-[1.15] font-extrabold tracking-tight min-[380px]:mt-4 min-[380px]:text-[1.75rem] sm:text-5xl lg:text-[3.5rem]"
                style={retraso(80)}
              >
                <Titulo />
              </h1>

              <p className="aparecer mt-2 text-[0.9375rem] leading-snug text-white/80 min-[380px]:text-base min-[380px]:leading-normal min-[380px]:mt-3 sm:mt-5 sm:text-xl" style={retraso(160)}>
                {workshop.resumen}
              </p>

              {/* Fecha, hora y modalidad */}
              <ul
                className="aparecer glass mt-4 grid grid-cols-2 gap-x-3 gap-y-2 rounded-2xl px-3 py-2.5 text-[0.8125rem] min-[380px]:py-3 font-semibold min-[380px]:mt-5 min-[380px]:px-4 min-[380px]:text-sm sm:mt-7 sm:max-w-lg sm:text-base"
                style={retraso(240)}
                aria-label="Fecha, hora y modalidad"
              >
                <li className="flex items-center gap-2">
                  <CalendarIcon className="size-4 shrink-0 text-[#ff6b8f]" />
                  <span className="sm:hidden">{f.textoCorto}</span>
                  <span className="hidden sm:inline">{f.texto}</span>
                </li>
                <li className="flex items-center gap-2">
                  <ClockIcon className="size-4 shrink-0 text-[#ff6b8f]" />
                  {f.horario}
                </li>
                <li className="flex items-center gap-2">
                  <VideoIcon className="size-4 shrink-0 text-[#ff6b8f]" />
                  {workshop.modalidad}
                </li>
                <li className="flex items-center gap-2 text-white/80">
                  <span aria-hidden="true">🇻🇪</span>
                  {f.zona}
                </li>
              </ul>

              <div className="aparecer mt-3 min-[380px]:mt-5" style={retraso(300)}>
                <Precio />
              </div>

              {/* Botones de reserva */}
              <div className="aparecer mt-3 flex flex-col gap-2.5 min-[380px]:mt-5 min-[380px]:gap-3 sm:mt-7 sm:flex-row" style={retraso(360)}>
                <BotonReservar opcion="completo" className="btn btn-primary btn-brillo shadow-red/40">
                  Reservar mi cupo
                  <span aria-hidden="true">→</span>
                </BotonReservar>
                <BotonReservar opcion="mitad" className="btn btn-vidrio">
                  Reservar con el 50%
                </BotonReservar>
              </div>

              <p className="aparecer mt-3 text-sm font-semibold text-[#ff8fab]" style={retraso(420)}>
                {workshop.cupos} · {f.duracion}
              </p>

              {/* Cuenta regresiva (escritorio) */}
              <CuentaRegresiva inicioISO={f.inicioISO} className="aparecer mt-6 hidden max-w-sm lg:block" />
            </div>

            {/* ---- Columna de foto ---- */}
            <div className="aparecer relative mx-auto w-full max-w-sm lg:max-w-md" style={retraso(200)}>
              <Inclinar>
                <div className="relative overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-black/40">
                  <Image
                    src={asset(foto.src)}
                    alt={workshop.fotos.alt}
                    width={foto.ancho}
                    height={foto.alto}
                    sizes="(min-width: 1024px) 448px, 384px"
                    className="h-auto w-full"
                  />
                  {/* Degradado inferior y reflejo de luz que sigue al mouse */}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/10 to-transparent" />
                  <div aria-hidden="true" className="reflejo absolute inset-0" />

                  {/* Cuenta regresiva sobre la foto (celular y tablet) */}
                  <CuentaRegresiva inicioISO={f.inicioISO} className="absolute inset-x-4 bottom-4 lg:hidden" />

                  {/* Fechas sobre la foto (escritorio) */}
                  <div className="absolute inset-x-5 bottom-5 hidden items-end justify-between lg:flex">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.3em] text-white/70">{f.mes}</p>
                      <p className="font-display text-5xl leading-none font-extrabold">
                        {f.dias[0]}
                        <span className="text-red"> · </span>
                        {f.dias[1]}
                      </p>
                    </div>
                    <p className="text-right text-sm font-semibold text-white/80">
                      {f.horario}
                      <br />
                      {f.zona}
                    </p>
                  </div>
                </div>
              </Inclinar>

              {/* Etiquetas flotantes de vidrio */}
              <div className="flotar absolute -top-4 -left-3 flex border border-white/15 bg-navy-dark/75 backdrop-blur-md items-center gap-2 rounded-2xl px-3 py-2 text-sm font-bold shadow-lg sm:-left-8">
                <span className="relative flex size-2.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-red opacity-75" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-red" />
                </span>
                {workshop.modalidad}
              </div>
              <div className="flotar-2 absolute top-1/3 -right-3 rounded-2xl bg-red-strong px-3 py-2 text-sm font-bold shadow-lg shadow-red/30 sm:-right-8">
                {workshop.cupos}
              </div>
            </div>
          </div>
        </section>

        <ParaTi />
        <Aprenderas />
        <Recibes />
        <Equipo />
        <Resultados />
        <Preguntas />
        <Cierre precio={<Precio className="justify-center" />} />
      </main>
      <Pie whatsappHref={whatsappConsulta} />
      <RevelarAlBajar />
    </ReservaProvider>
  );
}
