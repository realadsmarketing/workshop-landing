# Progreso del proyecto

**Fase actual:** Fase 1 — Hero y reserva (lista, faltan datos tuyos marcados "POR DEFINIR")

## Hecho
### Fase 0
- Plano en `docs/PLANO.md`. Next.js 16 + TypeScript + Tailwind 4.
- Código en GitHub: https://github.com/realadsmarketing/workshop-landing (rama `main`).
- Publicado en GitHub Pages: https://realadsmarketing.github.io/workshop-landing/ (se actualiza solo con cada push).

### Fase 1
- Logo real (Real ADS) en `public/brand/logo.png` + versión blanca `logo-blanco.png` + ícono de pestaña `src/app/icon.png`.
- Colores de la marca: azul marino `#0F1F57`, rojo `#EF0643` (y `#D10439` para botones/texto pequeño por contraste).
- **Todos los textos y datos en `src/content/workshop.ts`** (título, fechas, precio, métodos de pago, mensajes de WhatsApp).
- Encabezado con logo y botón "Reservar" fijo arriba.
- Hero: etiqueta, título con "vender más" resaltado, resumen, fechas/duración/hora, 2 botones, "Cupos limitados". En escritorio, tarjeta calendario "15 · 16 DIC".
- Botones "Reservar mi cupo" (pago completo) y "Reservar con el 50%": abren una ventana con monto, métodos de pago (con botón Copiar), 3 pasos y botón "Enviar comprobante por WhatsApp" con mensaje prellenado.
- Enlace wa.me seguro (`src/lib/whatsapp.ts`): valida teléfono, limpia caracteres raros, codifica el texto.
- Probado: sin scroll en iPhone SE, iPhone 13, Galaxy S8 y escritorio; sin errores en consola; ventana accesible (Esc cierra, foco vuelve al botón).

## Falta
- Completar datos "POR DEFINIR" (ver abajo).
- Fase 2: agenda, beneficios, FAQ, CTA final y footer.

## Decisiones tomadas
- Next.js 16 (no 15) porque la 15 traía una dependencia con un aviso de seguridad.
- Carpeta `src/` para el código; App Router.
- Sin base de datos ni correo en v1 (reservas por enlace wa.me).
- **Publicación en GitHub Pages en lugar de Vercel** (el usuario no pudo configurar Vercel). Implica:
  - Sitio 100% estático: no hay código de servidor; todo se arma al construir (build).
  - Ruta base `/workshop-landing` (variable `PAGES_BASE_PATH` en el workflow). Archivos de `/public` se referencian con `asset()` de `src/lib/asset.ts`.
  - `WHATSAPP_PHONE` se carga como *variable* de GitHub Actions (no secreto: el número es visible en el enlace de WhatsApp de todas formas).
  - Repositorio público (requisito de GitHub Pages gratis).
- Colores del plano original reemplazados por los de la marca Real ADS (pedido del usuario).
- Dos formas de reservar (completo / 50%) con datos de pago visibles en la página; el comprobante se envía por WhatsApp (el enlace wa.me no puede adjuntar imágenes: la persona adjunta la captura en el chat).
- El número de WhatsApp va en `src/content/workshop.ts` (es público); la variable `WHATSAPP_PHONE` es opcional y lo reemplaza.

## Pendiente de tu parte
- [x] Cuenta de GitHub y repositorio creado.
- [x] Activar GitHub Pages con fuente "GitHub Actions".
- [x] Logo real.
- [x] Número de WhatsApp: 584147867379.
- [x] Fechas: 15 y 16 de diciembre, 2 horas cada día, hora de Venezuela.
- [ ] Hora de inicio.
- [ ] Precio total (USD) y fecha límite para pagar el otro 50%.
- [ ] Datos de pago (Pago Móvil, Zelle, Binance u otros).
- [ ] Modalidad: ¿online (Zoom/Meet) o presencial (dónde)?
- [ ] Confirmar nombre corto "Cierra el año vendiendo más" y textos del Hero.
- [ ] Fotos (tuyas / del ponente / de eventos) — Fase 2.
