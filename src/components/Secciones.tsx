import Image from "next/image";
import { workshop } from "@/content/workshop";
import { asset } from "@/lib/asset";
import { BotonListaEspera, BotonReservar } from "./Reserva";
import { CuentaRegresiva } from "./CuentaRegresiva";
import {
  AcompanamientoIcon,
  CheckIcon,
  ComentarioIcon,
  ComillasIcon,
  CompartirIcon,
  CorazonIcon,
  GrabacionIcon,
  ChevronIcon,
  ComunidadIcon,
  GuiaIcon,
  IAIcon,
  InstagramIcon,
  WhatsAppIcon,
} from "./icons";

const d = (ms: number) => ({ "--retraso": `${ms}ms` }) as React.CSSProperties;

/* ---------- Piezas reutilizables ---------- */

function Encabezado({
  id,
  etiqueta,
  titulo,
  oscuro = false,
  centrado = false,
}: {
  id: string;
  etiqueta: string;
  titulo: string;
  oscuro?: boolean;
  centrado?: boolean;
}) {
  return (
    <div data-revelar className={centrado ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`text-xs font-bold tracking-[0.2em] uppercase ${oscuro ? "text-[#ff8fab]" : "text-red-strong"}`}>
        {etiqueta}
      </p>
      <h2
        id={id}
        className={`mt-2 font-display text-[1.75rem] leading-tight font-extrabold tracking-tight sm:text-4xl ${
          oscuro ? "text-white" : "text-navy"
        }`}
      >
        {titulo}
      </h2>
    </div>
  );
}

/** Botón "Esto es para mí" que abre la reserva */
export function BotonParaMi({ oscuro = false, className = "" }: { oscuro?: boolean; className?: string }) {
  return (
    <div data-revelar className={`mt-10 flex justify-center ${className}`}>
      <BotonReservar
        opcion="completo"
        className={`btn btn-brillo w-full sm:w-auto sm:px-10 ${oscuro ? "btn-primary shadow-red/40" : "btn-primary"}`}
      >
        {workshop.botonSeccion}
        <span aria-hidden="true">→</span>
      </BotonReservar>
    </div>
  );
}

/* ---------- 1. Para ti ---------- */
export function ParaTi() {
  const s = workshop.paraTi;
  return (
    <section id="para-ti" className="scroll-mt-12 lg:scroll-mt-0 bg-bg py-20 sm:py-28" aria-labelledby="para-ti-titulo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Encabezado id="para-ti-titulo" etiqueta={s.etiqueta} titulo={s.titulo} centrado />
        <ul className="mx-auto mt-8 grid max-w-4xl gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4">
          {s.puntos.map((p, i) => (
            <li
              key={p}
              data-revelar
              style={d(i * 100)}
              className="group flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 sm:block sm:p-6 ring-navy/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/10"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-red/10 text-red-strong transition group-hover:bg-red-strong group-hover:text-white">
                <CheckIcon className="size-5" />
              </span>
              <p className="text-base leading-snug font-semibold text-navy sm:mt-4 sm:text-lg">{p}</p>
            </li>
          ))}
        </ul>
        <p data-revelar className="mx-auto mt-8 max-w-2xl text-center text-base text-navy/70 sm:text-lg">
          {s.nota}
        </p>
        <BotonParaMi />
      </div>
    </section>
  );
}

/* ---------- 2. Aprenderás ---------- */
export function Aprenderas() {
  const s = workshop.aprenderas;
  return (
    <section id="aprenderas" className="scroll-mt-12 lg:scroll-mt-0 bg-white py-20 sm:py-28" aria-labelledby="aprenderas-titulo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Encabezado id="aprenderas-titulo" etiqueta={s.etiqueta} titulo={s.titulo} />
        <ol className="mt-10 grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {s.puntos.map((p, i) => (
            <li
              key={p.titulo}
              data-revelar
              style={d((i % 3) * 90)}
              className="group flex gap-4 border-t border-navy/10 py-6"
            >
              <span
                aria-hidden="true"
                className="w-11 shrink-0 font-display text-3xl leading-none font-extrabold text-red/70 transition group-hover:text-red-strong"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-lg font-bold text-navy">{p.titulo}</h3>
                <p className="mt-1 text-navy/70">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <BotonParaMi />
      </div>
    </section>
  );
}

/* ---------- 3. Recibes (oscuro, vidrio) ---------- */
const iconos = {
  guia: GuiaIcon,
  ia: IAIcon,
  comunidad: ComunidadIcon,
  acompanamiento: AcompanamientoIcon,
  grabacion: GrabacionIcon,
} as const;

export function Recibes() {
  const s = workshop.recibes;
  return (
    <section
      id="recibes"
      className="hero-fondo relative isolate scroll-mt-12 lg:scroll-mt-0 overflow-hidden py-20 text-white sm:py-28"
      aria-labelledby="recibes-titulo"
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="luz top-10 -left-20 size-72 bg-red/60" />
        <div className="luz -right-20 bottom-0 size-80 bg-[#3b5bdb]" style={{ animationDelay: "-6s" }} />
      </div>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Encabezado id="recibes-titulo" etiqueta={s.etiqueta} titulo={s.titulo} oscuro centrado />
        <ul className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
          {s.puntos.map((p, i) => {
            const Icono = iconos[p.icono];
            return (
              <li
                key={p.titulo}
                data-revelar
                style={d(i * 100)}
                className="glass flex items-start gap-4 rounded-2xl p-4 transition duration-300 sm:block sm:p-6 hover:-translate-y-1 hover:bg-white/12"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br sm:size-12 from-red to-red-strong shadow-lg shadow-red/30">
                  <Icono className="size-6" />
                </span>
                <div>
                  <h3 className="text-lg font-bold sm:mt-5">{p.titulo}</h3>
                  <p className="mt-1 text-white/75">{p.texto}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <BotonParaMi oscuro />
      </div>
    </section>
  );
}

/* ---------- 4. Equipo ---------- */
export function Equipo() {
  const s = workshop.equipo;
  return (
    <section id="equipo" className="scroll-mt-12 lg:scroll-mt-0 bg-bg py-20 sm:py-28" aria-labelledby="equipo-titulo">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div data-revelar className="relative">
          <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-navy/15">
            <Image
              src={asset(s.foto.src)}
              alt={s.fotoAlt}
              width={s.foto.ancho}
              height={s.foto.alto}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full transition duration-700 hover:scale-105"
            />
          </div>
          {/* Datos destacados sobre la foto */}
          <div className="glass-claro mt-4 grid grid-cols-3 divide-x divide-navy/10 rounded-2xl py-4 shadow-xl shadow-navy/10 sm:absolute sm:right-8 sm:-bottom-6 sm:left-8 sm:mt-0">
            {s.datos.map((x) => (
              <div key={x.texto} className="px-2 text-center sm:px-4">
                <p className="font-display text-2xl font-extrabold text-red-strong sm:text-3xl">{x.valor}</p>
                <p className="text-xs leading-snug font-medium text-navy/80 sm:text-sm">{x.texto}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="sm:mt-6 lg:mt-0">
          <Encabezado id="equipo-titulo" etiqueta={s.etiqueta} titulo={s.titulo} />
          <p data-revelar className="mt-4 text-base text-navy/75 sm:text-lg">
            {s.texto}
          </p>
          <ul className="mt-8 space-y-4">
            {s.personas.map((p, i) => (
              <li
                key={p.nombre}
                data-revelar
                style={d(i * 120)}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy/5 sm:p-5"
              >
                <Image
                  src={asset(p.foto)}
                  alt=""
                  width={240}
                  height={240}
                  className="size-16 shrink-0 rounded-full object-cover ring-2 ring-red/70 ring-offset-2 sm:size-20"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg leading-tight font-extrabold text-navy sm:text-xl">{p.nombre}</h3>
                  <p className="mt-1 text-sm text-navy/70 sm:text-base">{p.rol}</p>
                </div>
                <a
                  href={`https://instagram.com/${p.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram de ${p.nombre} (@${p.instagram})`}
                  className="grid size-11 shrink-0 place-items-center rounded-full bg-navy text-white transition hover:scale-110 hover:bg-red-strong"
                >
                  <InstagramIcon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <BotonParaMi className="lg:justify-start" />
        </div>
      </div>
    </section>
  );
}

/* ---------- 4b. Resultados: comentarios + caso de éxito ---------- */
const iconosMetrica = [CorazonIcon, ComentarioIcon, CompartirIcon];

export function Resultados() {
  const s = workshop.resultados;
  const c = s.caso;
  return (
    <section id="resultados" className="scroll-mt-12 bg-white py-20 sm:py-28 lg:scroll-mt-0" aria-labelledby="resultados-titulo">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Encabezado id="resultados-titulo" etiqueta={s.etiqueta} titulo={s.titulo} centrado />

        {/* Comentarios: en celular se deslizan de lado; en pantallas grandes, cuadrícula */}
        <ul
          data-revelar
          tabIndex={0}
          className="sin-barra -mx-4 mt-10 flex snap-x rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy sm:rounded-none snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-4"
          aria-label="Comentarios de clientes"
        >
          {s.comentarios.map((q) => (
            <li
              key={q.texto}
              className="w-[80%] shrink-0 snap-center rounded-2xl bg-bg p-5 ring-1 ring-navy/5 transition duration-300 sm:w-auto sm:hover:-translate-y-1 sm:hover:shadow-lg sm:hover:shadow-navy/5"
            >
              <figure>
                <ComillasIcon className="size-7 text-red/70" />
                <blockquote className="mt-3 text-base leading-relaxed font-medium text-navy">{q.texto}</blockquote>
                <figcaption className="mt-4 flex items-center gap-2 text-sm text-navy/70">
                  <span aria-hidden="true" className="h-0.5 w-5 rounded-full bg-red" />
                  {q.autor}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-center text-xs text-navy/70 sm:hidden" aria-hidden="true">
          Desliza para ver más →
        </p>

        {/* Caso de éxito: video con IA */}
        <div
          data-revelar
          className="hero-fondo relative isolate mt-12 grid overflow-hidden rounded-[2rem] text-white shadow-2xl shadow-navy/20 md:grid-cols-[1fr_1.1fr]"
        >
          <div aria-hidden="true" className="luz -top-20 -right-20 -z-10 size-72 bg-red/60" />
          <div className="relative h-64 md:h-auto">
            <Image
              src={asset(c.foto.src)}
              alt={c.fotoAlt}
              width={c.foto.ancho}
              height={c.foto.alto}
              sizes="(min-width: 768px) 480px, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 to-transparent md:bg-gradient-to-r md:from-transparent md:to-navy-dark/60" />
            <span className="glass absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
              <GrabacionIcon className="size-4" /> Video con IA
            </span>
          </div>
          <div className="p-6 sm:p-10">
            <p className="text-xs font-bold tracking-[0.2em] text-[#ff8fab] uppercase">{c.etiqueta}</p>
            <h3 className="mt-2 font-display text-2xl leading-tight font-extrabold sm:text-3xl">{c.titulo}</h3>
            <ul className="mt-6 grid grid-cols-3 gap-2 sm:gap-3">
              {c.metricas.map((m, i) => {
                const Icono = iconosMetrica[i] ?? CorazonIcon;
                return (
                  <li key={m.texto} className="glass rounded-2xl px-2 py-4 text-center">
                    <Icono className="mx-auto size-5 text-[#ff8fab]" />
                    <p className="mt-2 font-display text-2xl font-extrabold sm:text-3xl">{m.valor}</p>
                    <p className="text-xs text-white/75 sm:text-sm">{m.texto}</p>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-white/80">{c.nota}</p>
          </div>
        </div>

        <BotonParaMi />
      </div>
    </section>
  );
}

/* ---------- 5. Preguntas (acordeón accesible) ---------- */
export function Preguntas() {
  const s = workshop.preguntas;
  return (
    <section id="preguntas" className="scroll-mt-12 lg:scroll-mt-0 bg-bg py-20 sm:py-28" aria-labelledby="preguntas-titulo">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Encabezado id="preguntas-titulo" etiqueta={s.etiqueta} titulo={s.titulo} centrado />
        <div className="mt-10 space-y-3">
          {s.lista.map((q, i) => (
            <details
              key={q.pregunta}
              data-revelar
              style={d(i * 80)}
              className="faq group rounded-2xl bg-white ring-1 ring-navy/5 open:bg-white open:shadow-lg open:shadow-navy/5 open:ring-navy/10"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-lg font-semibold text-navy focus-visible:outline-3 focus-visible:outline-navy [&::-webkit-details-marker]:hidden">
                {q.pregunta}
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy/5 transition duration-300 group-open:rotate-180 group-open:bg-red-strong group-open:text-white">
                  <ChevronIcon className="size-4" />
                </span>
              </summary>
              <p className="px-5 pb-5 text-navy/75">{q.respuesta}</p>
            </details>
          ))}
        </div>
        <BotonParaMi />
      </div>
    </section>
  );
}

/* ---------- 6. Cierre (oscuro) ---------- */
export function Cierre({ precio }: { precio: React.ReactNode }) {
  const s = workshop.cierre;
  return (
    <section className="hero-fondo relative isolate overflow-hidden py-20 text-white sm:py-28" aria-labelledby="cierre-titulo">
      <div aria-hidden="true" className="hero-rejilla absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="luz top-0 left-1/3 size-96 bg-red/60" />
      </div>
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 id="cierre-titulo" data-revelar className="font-display text-3xl leading-tight font-extrabold tracking-tight sm:text-5xl">
          {s.titulo}
        </h2>
        <p data-revelar style={d(100)} className="texto-degradado mt-4 font-display text-xl font-extrabold sm:text-2xl">
          {s.resaltado}
        </p>
        <div data-revelar style={d(200)} className="mt-8 flex justify-center">
          {precio}
        </div>
        <div data-revelar style={d(300)} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <BotonReservar opcion="completo" className="btn btn-primary btn-brillo shadow-red/40 sm:px-10">
            {workshop.botonSeccion}
            <span aria-hidden="true">→</span>
          </BotonReservar>
          <BotonReservar opcion="mitad" className="btn btn-vidrio">
            Reservar con el 50%
          </BotonReservar>
        </div>
        <div data-revelar style={d(350)} className="mt-4">
          <BotonListaEspera className="min-h-11 rounded-lg px-2 text-sm font-medium text-white/80 underline decoration-white/40 underline-offset-4 transition hover:text-white focus-visible:outline-3 focus-visible:outline-white">
            {workshop.listaEspera.enlace}
          </BotonListaEspera>
        </div>
        <CuentaRegresiva inicioISO={workshop.fechas.inicioISO} className="mx-auto mt-10 max-w-sm" />
      </div>
    </section>
  );
}

/* ---------- 7. Pie de página ---------- */
export function Pie({ whatsappHref }: { whatsappHref: string }) {
  const redes = [
    { usuario: workshop.redes.marca.usuario, nombre: workshop.redes.marca.nombre },
    ...workshop.equipo.personas.map((p) => ({ usuario: p.instagram, nombre: p.nombre })),
  ];
  return (
    <footer className="bg-navy-dark py-12 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 text-center sm:px-6 md:flex-row md:justify-between md:text-left">
        <Image src={asset("/brand/logo-blanco.webp")} alt="Real ADS Marketing Inmobiliario" width={360} height={173} className="h-14 w-auto" />
        <ul className="flex flex-wrap justify-center gap-x-5 gap-y-3" aria-label="Instagram">
          {redes.map((r) => (
            <li key={r.usuario}>
              <a
                href={`https://instagram.com/${r.usuario}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-sm text-white/80 transition hover:text-white"
              >
                <InstagramIcon className="size-4 text-[#ff8fab]" />@{r.usuario}
              </a>
            </li>
          ))}
          <li>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm text-white/80 transition hover:text-white"
            >
              <WhatsAppIcon className="size-4 text-whatsapp" />
              WhatsApp
            </a>
          </li>
        </ul>
      </div>
      <p className="mt-8 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Real ADS · Marketing Inmobiliario
      </p>
    </footer>
  );
}
