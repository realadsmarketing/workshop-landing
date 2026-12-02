import Image from "next/image";
import { workshop } from "@/content/workshop";
import { asset } from "@/lib/asset";
import { enlaceWhatsApp, rellenar } from "@/lib/whatsapp";
import { BotonReservar, ReservaProvider, type Opcion, type OpcionReserva } from "@/components/Reserva";
import { CalendarIcon, ClockIcon } from "@/components/icons";

/* --------------------------------------------------------------
 * Todo esto se calcula al construir la página (no en el navegador)
 * -------------------------------------------------------------- */
// Si existe la variable WHATSAPP_PHONE (GitHub Actions o .env.local), tiene prioridad.
const telefono = process.env.WHATSAPP_PHONE || workshop.whatsapp;
const valores = { nombre: workshop.nombre, fechas: workshop.fechas.texto };
const { precioUSD, fechaLimiteSaldo } = workshop.pago;

const formato = (n: number) =>
  new Intl.NumberFormat("es-VE", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(n);

const opciones: Record<Opcion, OpcionReserva> = {
  completo: {
    titulo: "Pago completo",
    monto: precioUSD !== null ? formato(precioUSD) : "Precio por definir",
    nota: "Asegura tu cupo con un solo pago.",
    whatsappHref: enlaceWhatsApp(telefono, rellenar(workshop.mensajes.completo, valores)),
  },
  mitad: {
    titulo: "Reserva con el 50%",
    monto: precioUSD !== null ? formato(precioUSD / 2) : "50% · por definir",
    nota: `El otro 50% se paga antes del ${fechaLimiteSaldo}.`,
    whatsappHref: enlaceWhatsApp(telefono, rellenar(workshop.mensajes.mitad, valores)),
  },
};

/** Divide el título para pintar en rojo la parte resaltada */
function Titulo() {
  const { titulo, tituloResaltado } = workshop;
  const i = titulo.indexOf(tituloResaltado);
  if (i < 0) return <>{titulo}</>;
  return (
    <>
      {titulo.slice(0, i)}
      <span className="relative whitespace-nowrap text-red-strong">
        {tituloResaltado}
        <svg
          viewBox="0 0 200 12"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute -bottom-1 left-0 h-2 w-full text-red/40"
        >
          <path d="M2 9C50 3 150 3 198 9" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
      </span>
      {titulo.slice(i + tituloResaltado.length)}
    </>
  );
}

export default function Home() {
  const f = workshop.fechas;

  return (
    <ReservaProvider opciones={opciones} metodos={workshop.pago.metodos.map((m) => ({ ...m, datos: [...m.datos] }))}>
      {/* ---------------- Encabezado ---------------- */}
      <header className="sticky top-0 z-20 border-b border-navy/5 bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 lg:h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#inicio" aria-label="Real ADS, ir al inicio" className="rounded-md focus-visible:outline-3 focus-visible:outline-navy">
            <Image src={asset("/brand/logo.png")} alt="Real ADS Marketing Inmobiliario" width={600} height={289} priority className="h-11 w-auto lg:h-14" />
          </a>
          <BotonReservar opcion="completo" className="btn btn-primary min-h-11 px-4 text-sm">
            Reservar
          </BotonReservar>
        </div>
      </header>

      <main id="inicio">
        {/* ---------------- Hero ---------------- */}
        <section className="relative overflow-hidden" aria-labelledby="titulo-principal">
          {/* Decoración: techo del logo, muy suave */}
          <svg
            viewBox="0 0 400 220"
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -right-24 w-[26rem] opacity-[0.07] sm:-right-10 lg:w-[36rem]"
          >
            <path d="M30 200 L190 30" stroke="#ef0643" strokeWidth="44" strokeLinecap="round" />
            <path d="M190 30 L370 200" stroke="#0f1f57" strokeWidth="44" strokeLinecap="round" />
          </svg>

          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pt-6 pb-10 sm:px-6 sm:pt-12 lg:grid-cols-[1.25fr_1fr] lg:pt-20 lg:pb-24">
            <div>
              <p className="aparecer inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-navy shadow-sm ring-1 ring-navy/10 sm:text-sm">
                <span className="latido size-2 rounded-full bg-red" aria-hidden="true" />
                {workshop.etiqueta}
              </p>

              <h1
                id="titulo-principal"
                className="aparecer mt-3 font-display text-[1.6rem] min-[380px]:mt-4 min-[380px]:text-[1.75rem] leading-[1.15] font-extrabold tracking-tight text-navy sm:text-5xl lg:text-6xl"
                style={{ "--retraso": "80ms" } as React.CSSProperties}
              >
                <Titulo />
              </h1>

              <p
                className="aparecer mt-3 text-base text-navy/80 sm:mt-5 sm:text-xl"
                style={{ "--retraso": "160ms" } as React.CSSProperties}
              >
                {workshop.resumen}
              </p>

              {/* Fecha y hora */}
              <ul
                className="aparecer mt-4 flex flex-wrap gap-2 text-[0.8125rem] font-semibold min-[380px]:mt-5 min-[380px]:text-sm sm:text-base lg:hidden"
                style={{ "--retraso": "240ms" } as React.CSSProperties}
                aria-label="Fecha y hora"
              >
                <li className="inline-flex items-center gap-2 rounded-lg bg-navy px-2.5 py-1.5 text-white min-[380px]:px-3 min-[380px]:py-2">
                  <CalendarIcon className="size-4 text-red" />
                  {f.texto}
                </li>
                <li className="inline-flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 text-navy ring-1 min-[380px]:px-3 min-[380px]:py-2 ring-navy/10">
                  <ClockIcon className="size-4 text-red-strong" />
                  {f.duracion}
                </li>
                <li className="inline-flex items-center gap-2 rounded-lg bg-white px-2.5 py-1.5 text-navy ring-1 min-[380px]:px-3 min-[380px]:py-2 ring-navy/10">
                  {f.horario} · {f.zona}
                </li>
              </ul>

              {/* Botones de reserva */}
              <div
                className="aparecer mt-5 flex flex-col gap-3 min-[380px]:mt-6 sm:mt-8 sm:flex-row"
                style={{ "--retraso": "320ms" } as React.CSSProperties}
              >
                <BotonReservar opcion="completo" className="btn btn-primary">
                  Reservar mi cupo
                  <span aria-hidden="true">→</span>
                </BotonReservar>
                <BotonReservar opcion="mitad" className="btn btn-outline">
                  Reservar con el 50%
                </BotonReservar>
              </div>

              <p
                className="aparecer mt-3 text-sm font-semibold text-red-strong lg:hidden"
                style={{ "--retraso": "400ms" } as React.CSSProperties}
              >
                {workshop.cupos}
              </p>
            </div>

            {/* Tarjeta calendario (solo pantallas grandes) */}
            <div
              className="aparecer hidden lg:block"
              style={{ "--retraso": "200ms" } as React.CSSProperties}
            >
              <div className="relative mx-auto max-w-sm rotate-2 rounded-3xl bg-navy p-8 text-white shadow-2xl shadow-navy/30 transition duration-500 hover:rotate-0">
                <div className="absolute -top-4 left-8 rounded-full bg-red px-4 py-1 text-sm font-bold">
                  {workshop.cupos}
                </div>
                <p className="text-sm font-semibold tracking-[0.3em] text-white/70">{f.mes}</p>
                <p className="font-display text-7xl leading-none font-extrabold">
                  {f.dias[0]}
                  <span className="text-red"> · </span>
                  {f.dias[1]}
                </p>
                <div className="mt-6 space-y-3 border-t border-white/15 pt-6 text-lg">
                  <p className="flex items-center gap-3">
                    <ClockIcon className="size-5 text-red" />
                    {f.duracion}
                  </p>
                  <p className="flex items-center gap-3">
                    <CalendarIcon className="size-5 text-red" />
                    {f.horario}
                  </p>
                  <p className="text-white/70">{f.zona}</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </ReservaProvider>
  );
}
