"use client";

import { useEffect, useRef, useState } from "react";

type Item = { id: string; texto: string };

/**
 * Menú de secciones. Marca la sección que se está viendo y, en celular,
 * desliza la barra para que el botón activo siempre quede visible.
 */
export function MenuSecciones({ items, variante }: { items: readonly Item[]; variante: "movil" | "escritorio" }) {
  const [activo, setActivo] = useState<string | null>(null);
  const barraRef = useRef<HTMLUListElement>(null);

  // Detecta qué sección está en pantalla
  useEffect(() => {
    const secciones = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    const obs = new IntersectionObserver(
      (entradas) => {
        const visible = entradas.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActivo(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    secciones.forEach((s) => obs.observe(s));

    // Al volver arriba (Hero), ningún botón queda marcado
    const alDesplazar = () => {
      const primera = secciones[0];
      if (primera && window.scrollY + window.innerHeight * 0.45 < primera.offsetTop) setActivo(null);
    };
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", alDesplazar);
    };
  }, [items]);

  // En celular, mueve la barra horizontal para mostrar el botón activo
  useEffect(() => {
    const barra = barraRef.current;
    if (!barra || !activo || variante !== "movil") return;
    const boton = barra.querySelector<HTMLElement>(`[data-id="${activo}"]`);
    if (!boton) return;
    barra.scrollTo({ left: boton.offsetLeft - barra.clientWidth / 2 + boton.clientWidth / 2, behavior: "smooth" });
  }, [activo, variante]);

  if (variante === "escritorio") {
    return (
      <nav aria-label="Secciones" className="hidden lg:block">
        <ul className="flex gap-1">
          {items.map((m) => (
            <li key={m.id}>
              <a
                href={`#${m.id}`}
                aria-current={activo === m.id ? "true" : undefined}
                className={`inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition ${
                  activo === m.id ? "bg-white/15 text-white" : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                {m.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <nav aria-label="Secciones" className="lg:hidden">
      <ul
        ref={barraRef}
        className="sin-barra flex gap-2 overflow-x-auto px-4 pb-2 [mask-image:linear-gradient(90deg,transparent,black_16px,black_calc(100%-24px),transparent)] sm:px-6"
      >
        {items.map((m) => (
          <li key={m.id} className="shrink-0">
            <a
              href={`#${m.id}`}
              data-id={m.id}
              aria-current={activo === m.id ? "true" : undefined}
              className={`relative inline-flex h-8 items-center rounded-full border px-3 text-xs after:absolute after:-inset-y-1.5 after:inset-x-0 after:content-[""] font-semibold whitespace-nowrap transition duration-300 ${
                activo === m.id
                  ? "border-red-strong bg-red-strong text-white shadow-md shadow-red/30"
                  : "border-white/15 bg-white/[0.07] text-white/80 active:bg-white/20"
              }`}
            >
              {m.texto}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
