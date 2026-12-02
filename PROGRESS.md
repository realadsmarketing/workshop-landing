# Progreso del proyecto

**Fase actual:** Fase 0 — Preparación (en curso: falta GitHub + Vercel)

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

## Falta (Fase 0)
- Subir el código a un repositorio de GitHub.
- Conectar el repositorio a Vercel y ver la URL pública.

## Decisiones tomadas
- Next.js 16 (no 15) porque la 15 traía una dependencia con un aviso de seguridad.
- Carpeta `src/` para el código; App Router.
- Sin base de datos ni correo en v1 (reservas por enlace wa.me).

## Pendiente de tu parte
- [ ] Cuenta de GitHub y repositorio vacío creado.
- [ ] Cuenta de Vercel (iniciar sesión con GitHub).
- [ ] Logo real (SVG o PNG) — puede esperar a la Fase 1.
- [ ] Número de WhatsApp Business (formato internacional sin +) — Fase 1.
