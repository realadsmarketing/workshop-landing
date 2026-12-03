"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { CheckIcon, CloseIcon, CopyIcon, WhatsAppIcon } from "./icons";
import { ListaEspera } from "./ListaEspera";
import { workshop } from "@/content/workshop";

/* ----------------------------------------------------------------
 * Tipos: los datos llegan ya preparados desde el servidor (page.tsx)
 * ---------------------------------------------------------------- */
export type Opcion = "completo" | "mitad";

export type OpcionReserva = {
  titulo: string;
  monto: string;
  montoAntes?: string;
  nota?: string;
  whatsappHref: string;
};

export type MetodoPago = {
  nombre: string;
  nota?: string;
  datos: { etiqueta: string; valor: string; copiar?: string }[];
};

type Ctx = { abrir: (o: Opcion) => void; abrirLista: () => void };
const ReservaCtx = createContext<Ctx | null>(null);

/* ----------------------------------------------------------------
 * Proveedor: guarda qué ventana está abierta y dibuja la ventana
 * ---------------------------------------------------------------- */
export function ReservaProvider({
  opciones,
  metodos,
  notaBolivares,
  telefono,
  children,
}: {
  opciones: Record<Opcion, OpcionReserva>;
  metodos: MetodoPago[];
  notaBolivares?: string;
  /** Número de WhatsApp ya validado (para la lista de espera) */
  telefono: string;
  children: React.ReactNode;
}) {
  const [opcion, setOpcion] = useState<Opcion>("completo");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const disparadorRef = useRef<HTMLElement | null>(null);

  const abrir = useCallback((o: Opcion) => {
    disparadorRef.current = document.activeElement as HTMLElement | null;
    setOpcion(o);
    dialogRef.current?.showModal();
  }, []);

  const cerrar = () => dialogRef.current?.close();

  // Lista de espera: si se abre desde la reserva, se cierra la reserva primero
  const listaRef = useRef<HTMLDialogElement>(null);
  const disparadorListaRef = useRef<HTMLElement | null>(null);
  const abrirLista = useCallback(() => {
    const d = dialogRef.current;
    if (d?.open) {
      disparadorListaRef.current = disparadorRef.current;
      disparadorRef.current = null;
      d.close();
    } else {
      disparadorListaRef.current = document.activeElement as HTMLElement | null;
    }
    listaRef.current?.showModal();
  }, []);
  const cerrarLista = () => listaRef.current?.close();
  useEffect(() => {
    const d = listaRef.current;
    if (!d) return;
    const alCerrar = () => disparadorListaRef.current?.focus();
    d.addEventListener("close", alCerrar);
    return () => d.removeEventListener("close", alCerrar);
  }, []);

  // Al cerrar, devolver el foco al botón que abrió la ventana (accesibilidad)
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const alCerrar = () => disparadorRef.current?.focus();
    d.addEventListener("close", alCerrar);
    return () => d.removeEventListener("close", alCerrar);
  }, []);

  const actual = opciones[opcion];

  return (
    <ReservaCtx.Provider value={{ abrir, abrirLista }}>
      {children}

      <dialog
        ref={dialogRef}
        aria-labelledby="reserva-titulo"
        className="reserva-dialog"
        onClick={(e) => {
          // Tocar fuera de la tarjeta cierra la ventana
          if (e.target === e.currentTarget) cerrar();
        }}
      >
        <div className="flex max-h-[inherit] flex-col">
          {/* Encabezado */}
          <div className="flex items-start justify-between gap-4 border-b border-navy/10 px-5 pt-5 pb-4 sm:px-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-red-strong uppercase">Reserva tu cupo</p>
              <h2 id="reserva-titulo" className="font-display text-xl font-extrabold text-navy">
                {actual.titulo}
              </h2>
            </div>
            <button
              type="button"
              onClick={cerrar}
              className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full text-navy/70 transition hover:bg-navy/5 hover:text-navy"
              aria-label="Cerrar"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          {/* Contenido con scroll */}
          <div className="overflow-y-auto px-5 py-5 sm:px-6">
            {/* Selector entre pago completo y 50% */}
            <div role="group" aria-label="Tipo de reserva" className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-navy/5 p-1">
              {(["completo", "mitad"] as const).map((o) => (
                <button
                  key={o}
                  type="button"
                  aria-pressed={opcion === o}
                  onClick={() => setOpcion(o)}
                  className={`min-h-11 rounded-lg px-3 text-sm font-semibold transition ${
                    opcion === o ? "bg-white text-navy shadow-sm" : "text-navy/70 hover:text-navy"
                  }`}
                >
                  {o === "completo" ? "Pago completo" : "Reservar con 50%"}
                </button>
              ))}
            </div>

            <div className="relative mb-6 overflow-hidden rounded-2xl bg-navy px-5 py-4 text-white">
              <div aria-hidden="true" className="absolute -top-10 -right-10 size-32 rounded-full bg-red/40 blur-2xl" />
              <p className="relative text-sm text-white/80">Monto a pagar</p>
              <p className="relative flex items-baseline gap-3">
                <span className="font-display text-3xl font-extrabold">{actual.monto}</span>
                {actual.montoAntes && (
                  <span className="text-lg text-white/60 line-through">
                    <span className="sr-only">Antes </span>
                    {actual.montoAntes}
                  </span>
                )}
              </p>
              {actual.nota && <p className="relative mt-1 text-sm text-white/80">{actual.nota}</p>}
              {notaBolivares && <p className="relative mt-2 text-xs text-white/70">{notaBolivares}</p>}
            </div>

            <ol className="space-y-6">
              <Paso n={1} titulo="Paga con uno de estos métodos">
                <div className="mt-3 space-y-3">
                  {metodos.map((m) => (
                    <div key={m.nombre} className="rounded-xl border border-navy/10 bg-white">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-b border-navy/10 px-4 py-2">
                        <p className="text-sm font-bold text-navy">{m.nombre}</p>
                        {m.nota && <p className="text-xs text-navy/70">{m.nota}</p>}
                      </div>
                      <dl className="divide-y divide-navy/5">
                        {m.datos.map((d) => (
                          <div key={d.etiqueta} className="relative py-1 pr-14 pl-4 min-[400px]:pr-28">
                            <dt className="text-xs text-navy/70">{d.etiqueta}</dt>
                            <dd className="font-medium [overflow-wrap:anywhere] text-navy">
                              {d.valor}
                              <span className="absolute top-1/2 right-1 -translate-y-1/2">
                                <BotonCopiar valor={d.copiar ?? d.valor} etiqueta={`${m.nombre}: ${d.etiqueta}`} />
                              </span>
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </Paso>
              <Paso n={2} titulo="Toma una captura del comprobante" />
              <Paso n={3} titulo="Envíanos el comprobante por WhatsApp">
                <p className="mt-1 text-sm text-navy/70">
                  Se abrirá el chat con el mensaje listo. Adjunta la captura y envía.
                </p>
              </Paso>
            </ol>
          </div>

          {/* Botón final fijo abajo */}
          <div className="border-t border-navy/10 px-5 py-4 sm:px-6">
            <a href={actual.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
              <WhatsAppIcon className="size-6" />
              <span>
                Enviar comprobante<span className="hidden min-[400px]:inline"> por WhatsApp</span>
              </span>
            </a>
            <button
              type="button"
              onClick={abrirLista}
              className="mt-1 -mb-2 min-h-11 w-full rounded-lg text-sm font-medium text-navy/75 underline decoration-navy/30 underline-offset-4 transition hover:text-navy"
            >
              {workshop.listaEspera.enlaceCorto}
            </button>
          </div>
        </div>
      </dialog>

      <ListaEspera ref={listaRef} telefono={telefono} onCerrar={cerrarLista} />
    </ReservaCtx.Provider>
  );
}

function Paso({ n, titulo, children }: { n: number; titulo: string; children?: React.ReactNode }) {
  return (
    <li className="flex gap-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-red-strong font-bold text-white" aria-hidden="true">
        {n}
      </span>
      <div className="min-w-0 flex-1 pt-1">
        <p className="font-semibold text-navy">
          <span className="sr-only">Paso {n}: </span>
          {titulo}
        </p>
        {children}
      </div>
    </li>
  );
}

function BotonCopiar({ valor, etiqueta }: { valor: string; etiqueta: string }) {
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(valor);
    } catch {
      // Respaldo para navegadores sin acceso al portapapeles
      const t = document.createElement("textarea");
      t.value = valor;
      document.body.appendChild(t);
      t.select();
      document.execCommand("copy");
      t.remove();
    }
    setCopiado(true);
    setTimeout(() => setCopiado(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copiar}
      className="flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-navy transition hover:bg-navy/5"
      aria-label={`Copiar ${etiqueta}`}
    >
      {copiado ? <CheckIcon className="size-4 text-green-700" /> : <CopyIcon className="size-4" />}
      <span aria-hidden="true" className="hidden min-[400px]:inline">{copiado ? "Copiado" : "Copiar"}</span>
      <span className="sr-only" aria-live="polite">{copiado ? `${etiqueta} copiado` : ""}</span>
    </button>
  );
}

/* ----------------------------------------------------------------
 * Botón que abre la ventana de reserva (se usa en varias partes)
 * ---------------------------------------------------------------- */
export function BotonReservar({
  opcion,
  className,
  children,
}: {
  opcion: Opcion;
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = useContext(ReservaCtx);
  return (
    <button type="button" aria-haspopup="dialog" onClick={() => ctx?.abrir(opcion)} className={className}>
      {children}
    </button>
  );
}

/** Enlace discreto que abre la lista de espera */
export function BotonListaEspera({ className, children }: { className?: string; children: React.ReactNode }) {
  const ctx = useContext(ReservaCtx);
  return (
    <button type="button" onClick={() => ctx?.abrirLista()} className={className}>
      {children}
    </button>
  );
}
