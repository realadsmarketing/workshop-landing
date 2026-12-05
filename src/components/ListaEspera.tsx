"use client";

import { forwardRef, useId, useState } from "react";
import { workshop } from "@/content/workshop";
import { enlaceWhatsApp, rellenar } from "@/lib/whatsapp";
import { CheckIcon, CloseIcon, WhatsAppIcon } from "./icons";

const L = workshop.listaEspera;

/** Solo se acepta un enlace de invitación de WhatsApp (evita enlaces raros por error de tipeo) */
const GRUPO = /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9]{10,40}$/.test(L.grupo) ? L.grupo : null;

/** Letras (con acentos y ñ), espacios, punto, apóstrofo y guion. De 2 a 60 caracteres. */
const NOMBRE_VALIDO = /^\p{L}[\p{L}\p{M} .'-]{1,59}$/u;

/** Limpia el nombre: quita espacios repetidos y caracteres invisibles. */
export function limpiarNombre(valor: string): string {
  return valor
    .normalize("NFC")
    .replace(/[\u0000-\u001F\u007F​-‏‪-‮]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function validarNombre(valor: string): string | null {
  const n = limpiarNombre(valor);
  if (n.length < 2) return "Escribe tu nombre (mínimo 2 letras).";
  if (n.length > 60) return "El nombre es muy largo (máximo 60 caracteres).";
  if (!NOMBRE_VALIDO.test(n)) return "Usa solo letras y espacios.";
  return null;
}

/** Abre WhatsApp en otra pestaña sin perder la landing. */
function abrirEnlace(href: string) {
  const a = document.createElement("a");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.click();
}

type Props = { telefono: string; onCerrar: () => void };

/**
 * Ventana con un formulario corto: nombre + "¿qué te detiene hoy?".
 * Al enviar, abre WhatsApp con el mensaje listo para que el equipo lo anote.
 */
export const ListaEspera = forwardRef<HTMLDialogElement, Props>(function ListaEspera({ telefono, onCerrar }, ref) {
  const id = useId();
  const [nombre, setNombre] = useState("");
  const [motivo, setMotivo] = useState("");
  const [errores, setErrores] = useState<{ nombre?: string; motivo?: string }>({});
  const [enlace, setEnlace] = useState<string | null>(null);

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errNombre = validarNombre(nombre) ?? undefined;
    const errMotivo = (L.motivos as readonly string[]).includes(motivo) ? undefined : "Elige una opción.";
    setErrores({ nombre: errNombre, motivo: errMotivo });
    if (errNombre) {
      document.getElementById(`${id}-nombre`)?.focus();
      return;
    }
    if (errMotivo) {
      document.querySelector<HTMLInputElement>(`input[name="${id}-motivo"]`)?.focus();
      return;
    }
    const mensaje = rellenar(L.mensaje, {
      nombre: workshop.nombre,
      fechas: workshop.fechas.texto,
      persona: limpiarNombre(nombre),
      motivo,
    });
    const href = enlaceWhatsApp(telefono, mensaje);
    setEnlace(href);
    abrirEnlace(href);
  };

  // Al cerrar, el formulario vuelve a su estado inicial
  const reiniciar = () => {
    setNombre("");
    setMotivo("");
    setErrores({});
    setEnlace(null);
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-titulo`}
      className="reserva-dialog"
      onClose={reiniciar}
      onClick={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
    >
      <div className="flex max-h-[inherit] flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-navy/10 px-5 pt-5 pb-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-wider text-red-strong uppercase">{workshop.nombre}</p>
            <h2 id={`${id}-titulo`} className="font-display text-xl font-extrabold text-navy">
              {L.titulo}
            </h2>
          </div>
          <button
            type="button"
            onClick={onCerrar}
            className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full text-navy/70 transition hover:bg-navy/5 hover:text-navy"
            aria-label="Cerrar"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6">
          {enlace ? (
            <div role="status" className="py-4 text-center">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-whatsapp/15 text-green-700">
                <CheckIcon className="size-7" />
              </span>
              <p className="mt-4 font-semibold text-navy">{L.listo}</p>
              {GRUPO && (
                <a href={GRUPO} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp mt-5 w-full">
                  <WhatsAppIcon className="size-6" />
                  {L.grupoBoton}
                </a>
              )}
              <a
                href={enlace}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex min-h-11 items-center text-sm font-medium text-navy/75 underline decoration-navy/30 underline-offset-4 hover:text-navy"
              >
                ¿No se abrió el chat? Toca aquí
              </a>
            </div>
          ) : (
            <form noValidate onSubmit={enviar} className="space-y-5">
              <p className="text-navy/80">{L.texto}</p>

              <div>
                <label htmlFor={`${id}-nombre`} className="block font-semibold text-navy">
                  Tu nombre
                </label>
                <input
                  id={`${id}-nombre`}
                  type="text"
                  autoComplete="name"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  maxLength={60}
                  required
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  aria-invalid={errores.nombre ? true : undefined}
                  aria-describedby={errores.nombre ? `${id}-error-nombre` : undefined}
                  className={`mt-2 block min-h-12 w-full rounded-xl border bg-white px-4 text-base text-navy outline-none placeholder:text-navy/40 focus:ring-3 ${
                    errores.nombre ? "border-red-strong focus:ring-red/20" : "border-navy/20 focus:border-navy focus:ring-navy/15"
                  }`}
                  placeholder="Ej.: María Pérez"
                />
                {errores.nombre && (
                  <p id={`${id}-error-nombre`} className="mt-1.5 text-sm font-medium text-red-strong">
                    {errores.nombre}
                  </p>
                )}
              </div>

              <fieldset aria-describedby={errores.motivo ? `${id}-error-motivo` : undefined}>
                <legend className="font-semibold text-navy">{L.pregunta}</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {L.motivos.map((m) => (
                    <label
                      key={m}
                      className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-3 text-sm font-medium transition has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-navy ${
                        motivo === m ? "border-navy bg-navy text-white" : "border-navy/15 bg-white text-navy hover:border-navy/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`${id}-motivo`}
                        value={m}
                        checked={motivo === m}
                        onChange={() => setMotivo(m)}
                        className="size-4 shrink-0 accent-red-strong"
                      />
                      {m}
                    </label>
                  ))}
                </div>
                {errores.motivo && (
                  <p id={`${id}-error-motivo`} className="mt-1.5 text-sm font-medium text-red-strong">
                    {errores.motivo}
                  </p>
                )}
              </fieldset>

              <button type="submit" className="btn btn-whatsapp w-full">
                <WhatsAppIcon className="size-6" />
                {L.boton}
              </button>
              <p className="text-center text-xs text-navy/70">Tu número llega solo al escribirnos por WhatsApp.</p>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
});
