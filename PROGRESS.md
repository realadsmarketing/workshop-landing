# Progreso del proyecto

**Fase actual:** Fase 0 cerrada ✅ — siguiente: Fase 1 (Hero y botón de WhatsApp)

## Hecho
- Plano guardado en `docs/PLANO.md`.
- Proyecto Next.js 16 + TypeScript + Tailwind CSS 4 creado (carpeta `workshop-landing`).
- Paleta de colores del plano cargada en `src/app/globals.css` (clases `bg-primary`, `text-ink`, `bg-whatsapp`, etc.).
- Fuentes Inter (cuerpo) y Montserrat (título, clase `font-display`).
- Idioma de la página en español (`lang="es"`).
- Logo provisional en `public/brand/logo.svg` (se reemplaza cuando llegue el real).
- Página de prueba "Hola" con los colores.
- `.env.example` con la variable `WHATSAPP_PHONE`; `.env*` está en `.gitignore` (los secretos no se suben).
- Dependencias sin vulnerabilidades conocidas (`npm audit` = 0).

- Código subido a GitHub: https://github.com/realadsmarketing/workshop-landing (rama `main`).
- Exportación estática (`output: "export"`) y workflow `.github/workflows/deploy.yml` que publica en GitHub Pages en cada push a `main`.

- GitHub Pages activado (fuente: GitHub Actions). Sitio publicado en:
  https://realadsmarketing.github.io/workshop-landing/

## Falta (Fase 1)
- Hero con título, resumen, badge de fecha/hora y botón "Reservar por WhatsApp".
- Enlace wa.me con mensaje prellenado y texto validado.
- Primera vista sin scroll en móviles comunes.

## Decisiones tomadas
- Next.js 16 (no 15) porque la 15 traía una dependencia con un aviso de seguridad.
- Carpeta `src/` para el código; App Router.
- Sin base de datos ni correo en v1 (reservas por enlace wa.me).
- **Publicación en GitHub Pages en lugar de Vercel** (el usuario no pudo configurar Vercel). Implica:
  - Sitio 100% estático: no hay código de servidor; todo se arma al construir (build).
  - Ruta base `/workshop-landing` (variable `PAGES_BASE_PATH` en el workflow). Archivos de `/public` se referencian con `asset()` de `src/lib/asset.ts`.
  - `WHATSAPP_PHONE` se carga como *variable* de GitHub Actions (no secreto: el número es visible en el enlace de WhatsApp de todas formas).
  - Repositorio público (requisito de GitHub Pages gratis).

## Pendiente de tu parte
- [x] Cuenta de GitHub y repositorio creado.
- [x] Activar GitHub Pages con fuente "GitHub Actions".
- [ ] Logo real (SVG o PNG) — puede esperar a la Fase 1.
- [ ] Número de WhatsApp Business (formato internacional sin +) — Fase 1.
- [ ] Nombre del workshop, resumen de 1 línea, fecha y hora exactas — Fase 1.
