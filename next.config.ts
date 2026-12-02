import type { NextConfig } from "next";

// GitHub Pages publica el sitio en /workshop-landing (el nombre del repositorio).
// En local (npm run dev) no hay subcarpeta.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export", // genera archivos estáticos en la carpeta "out"
  basePath,
  images: { unoptimized: true }, // GitHub Pages no puede optimizar imágenes al vuelo
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
