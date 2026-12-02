import Image from "next/image";
import { asset } from "@/lib/asset";

// Fase 0: página inicial de prueba. En la Fase 1 se reemplaza por el Hero real.
export default function Home() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-4 text-center">
      <Image src={asset("/brand/logo.svg")} alt="Logo" width={160} height={48} priority />
      <h1 className="font-display text-3xl font-extrabold text-ink sm:text-4xl">
        Hola 👋 La landing del workshop está en construcción
      </h1>
      <p className="max-w-md text-ink/80">
        Fase 0 lista: Next.js, Tailwind y la paleta de colores ya funcionan.
      </p>
      <div className="flex gap-2" aria-hidden="true">
        <span className="h-8 w-8 rounded-full bg-primary" />
        <span className="h-8 w-8 rounded-full bg-secondary" />
        <span className="h-8 w-8 rounded-full bg-accent" />
        <span className="h-8 w-8 rounded-full bg-whatsapp" />
      </div>
    </main>
  );
}
