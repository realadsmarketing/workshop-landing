"use client";

import { useEffect, useState } from "react";

type Resto = { d: number; h: number; m: number; s: number } | "en-vivo" | null;

function calcular(objetivo: number): Resto {
  const diff = objetivo - Date.now();
  if (diff <= 0) return "en-vivo";
  return {
    d: Math.floor(diff / 86_400_000),
    h: Math.floor((diff / 3_600_000) % 24),
    m: Math.floor((diff / 60_000) % 60),
    s: Math.floor((diff / 1000) % 60),
  };
}

/** Cuenta regresiva hasta el inicio del workshop. Se calcula en el navegador. */
export function CuentaRegresiva({ inicioISO, className = "" }: { inicioISO: string; className?: string }) {
  const [resto, setResto] = useState<Resto>(null);

  useEffect(() => {
    const objetivo = new Date(inicioISO).getTime();
    const tick = () => setResto(calcular(objetivo));
    const primero = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(primero);
      clearInterval(id);
    };
  }, [inicioISO]);

  if (resto === "en-vivo") {
    return (
      <p className={`glass rounded-2xl px-4 py-3 text-center font-bold text-white ${className}`}>
        🔴 ¡El workshop ya comenzó!
      </p>
    );
  }

  const piezas: [string, number | undefined][] = [
    ["días", resto?.d],
    ["horas", resto?.h],
    ["min", resto?.m],
    ["seg", resto?.s],
  ];

  return (
    <div className={className}>
      <p className="mb-2 text-xs font-semibold tracking-widest text-white/70 uppercase">Comienza en</p>
      {/* role="timer" anuncia que es un temporizador; aria-live="off" evita que el lector lo lea cada segundo */}
      <div role="timer" aria-live="off" className="grid grid-cols-4 gap-2">
        {piezas.map(([etiqueta, valor]) => (
          <div key={etiqueta} className="glass rounded-xl px-1 py-2 text-center">
            <span className="block font-display text-2xl font-extrabold text-white tabular-nums">
              {valor === undefined ? "--" : String(valor).padStart(2, "0")}
            </span>
            <span className="block text-[0.6875rem] font-medium text-white/70 uppercase">{etiqueta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
