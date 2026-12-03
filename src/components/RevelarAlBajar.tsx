"use client";

import { useEffect } from "react";

/**
 * Hace aparecer suavemente los elementos con el atributo data-revelar
 * cuando entran en pantalla. Si JavaScript no carga, todo se ve normal
 * (el efecto solo se activa cuando este código corre).
 */
export function RevelarAlBajar() {
  useEffect(() => {
    const raiz = document.documentElement;
    const elementos = document.querySelectorAll<HTMLElement>("[data-revelar]");
    if (!("IntersectionObserver" in window)) return;

    raiz.classList.add("revelar-listo");
    const obs = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    elementos.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return null;
}
