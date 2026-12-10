# Progreso del proyecto

**Estado:** ✅ Proyecto terminado — las 5 fases completas y la prueba real en teléfono confirmada por el usuario.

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

### Fase 1 (segunda vuelta: datos reales y diseño moderno)
- Datos reales: 15 y 16 de dic, 5:00–7:00 pm (Venezuela), en vivo por Zoom, $27 tachado → $9,99 "Solo por hoy", 50% = $5.
- Pagos: Pago Móvil Mercantil (0105) 0414-786-7379 V-26.706.369 (Bs. a tasa BCV del euro), Binance y Zinli (belloanam26@gmail.com). Botón Copiar copia sin guiones.
- Fotos del equipo en `public/fotos/` (WebP livianas). Hero usa `equipo-sonriendo.webp`; las otras dos quedan para la Fase 2.
- Estilo moderno: fondo azul oscuro con luces de color en movimiento y rejilla, tarjetas de vidrio (glassmorphism), título con degradado animado, destello en el botón principal, foto que se inclina con el mouse, etiquetas flotantes, cuenta regresiva hasta el 15/12 5:00 pm.
- Encabezado fijo de vidrio con logo blanco.
- Probado: sin scroll en iPhone SE / iPhone 13 / Galaxy S8 / escritorio; sin errores; respeta "reducir movimiento".

### Fase 2
- Secciones nuevas (componentes en `src/components/Secciones.tsx`, textos en `src/content/workshop.ts`):
  1. "Esto es para ti si…" (3 tarjetas + nota "no importa si estás empezando").
  2. "En 2 días aprenderás a" (6 puntos numerados).
  3. "Además vas a recibir" (fondo oscuro con vidrio: guías, prompts de IA, comunidad, acompañamiento).
  4. "Quiénes te enseñan": foto horizontal, Isabella López y Ana Bello con su Instagram, datos "1ª agencia" y "6 años".
  5. Preguntas frecuentes (acordeón accesible con `<details>`, se abre con transición suave).
  6. Cierre: "No esperes a enero…", precio, botones y cuenta regresiva.
  7. Pie: logo, @realads.ve, @andreaisabellal, @belloanam, WhatsApp de consultas.
- Botón "Esto es para mí" en cada sección (6 en total) → abre la reserva.
- Menú de anclas en el encabezado (solo escritorio).
- Las secciones aparecen suavemente al bajar (`RevelarAlBajar.tsx`); si JavaScript falla, todo se ve igual.
- Probado: todos los elementos táctiles ≥ 44 px, sin errores, primera vista sin scroll en todos los tamaños.

### Ajustes después de la Fase 2
- Nombre "Andrea Isabella López" (más reconocible). Orden igual a la foto: Ana Bello (izq.), Andrea Isabella López (der.).
- Fotos individuales redondas de cada una (`public/fotos/ana-bello.webp`, `andrea-isabella-lopez.webp`).
- Dato "+200 asesores inmobiliarios formados" y frase de casos de éxito.
- Pregunta "¿Queda grabado?" → (cambiado después: sí, 72 horas; ver "Resultados y grabación").
- **Barra de botones en celular** debajo del encabezado (Para ti · Aprenderás · Incluye · Equipo · Resultados · Dudas): marca la sección activa y se desliza sola (`MenuSecciones.tsx`). En escritorio, el menú de arriba también marca la sección.
- Tarjetas más compactas en celular (ícono al lado del texto).

### Resultados y grabación
- Sección **Resultados** (`Resultados()` en `Secciones.tsx`) después de Equipo: 4 comentarios reales de clientes en texto, **sin nombres ni cuentas** (pedido del usuario), con descripciones neutras; carrusel deslizable en celular, cuadrícula en escritorio.
- Caso de éxito "Video creado con IA para un desarrollo inmobiliario": 368 me gusta, 305 comentarios, 344 compartidos. Imagen recortada sin el nombre de la cuenta (`public/fotos/video-ia.webp`).
- No se agregaron estrellas ni calificaciones que los clientes no dieron.
- **La clase queda grabada**: acceso 72 horas + acompañamiento. Nuevo beneficio "Grabación por 72 horas" y FAQ actualizada.
- Botón "Resultados" en la barra de navegación (celular y escritorio).

### Fase 3
- Revisión automática con axe-core (WCAG 2.1 AA): **0 problemas** en celular y escritorio, con y sin la ventana de reserva abierta.
- Corregido: contraste de "Cupos limitados", etiqueta "Cupos" flotante y botón activo del menú (rojo `#D10439`); números de "Aprenderás" más visibles.
- Ventana de reserva: estructura correcta de la lista de datos; en celulares pequeños los datos de pago ya no se cortan con "…" (el botón Copiar muestra solo el ícono por debajo de 400 px y avisa "copiado" al lector de pantalla).
- Carrusel de comentarios se puede mover con el teclado.
- Etiquetas de la cuenta regresiva a 12 px (antes 11).
- Enlace "Saltar al contenido" (aparece al presionar Tab).
- Probado en 14 tamaños (280 px a 1920 px, incluso teléfono acostado): sin desborde de lado, sin letras < 12 px, toques ≥ 44 px, sin errores. Teclado: Tab recorre todo con anillo visible, Esc cierra la reserva y el foco vuelve al botón, preguntas abren con Enter.

### Lista de espera (pedido después de la Fase 3)
- Enlace discreto "¿Aún no puedes pagar? Anótate en la lista de espera" debajo de los botones del Cierre y dentro de la ventana de reserva (versión corta).
- Abre un formulario corto (`src/components/ListaEspera.tsx`): nombre + "¿Qué te detiene hoy?" (El pago / El horario / Quiero más información / Otro motivo).
- Validación: nombre de 2 a 60 caracteres, solo letras (con acentos), sin código ni caracteres invisibles; mensajes de error claros y el foco va al campo con error.
- Al enviar abre WhatsApp con el mensaje listo (nombre y motivo) para anotar a la persona y hacerle seguimiento. Si WhatsApp no se abre, hay un botón "Abrir WhatsApp".
- Textos editables en `workshop.listaEspera`.
- El otro 50% mantiene la fecha (antes del inicio, 15 de dic.); el usuario lo gestiona con seguimiento.

### Fase 4
- Imagen para compartir `public/og.jpg` (1200 × 630, 105 KB): logo, título, fechas, horario, "Cupos limitados" y foto del equipo. Sin precio a propósito (si cambia la oferta, la imagen no queda desactualizada).
- Textos para compartir en `workshop.compartir` (título, descripción, URL pública, imagen). Etiquetas Open Graph y Twitter, URL canónica, color de la barra del navegador (`theme-color`), ícono para iPhone (`apple-icon.png`).
- Velocidad: el título principal ya no aparece con animación (retrasaba la medición), logo en WebP (71 KB → 19 KB), ícono más liviano.
- Lighthouse (local, sin compresión): celular 75 → **98**; escritorio **100**. Accesibilidad, buenas prácticas y SEO: 100.
- Si cambias la URL (dominio propio), edita `workshop.compartir.url`.

### Fase 5
- Dominio: se queda la dirección gratis de GitHub (decisión del usuario). Si algún día cambia, editar `workshop.compartir.url`.
- Revisión final automática: 0 anclas rotas, 0 archivos faltantes, enlaces de Instagram correctos, página 404 presente, ningún secreto en el repositorio.
- Mensajes de WhatsApp revisados: pago completo ($9,99), 50% ($5, saldo $4,99), lista de espera (nombre + motivo) y consulta general. Todos van al 584165810101 (cambiado el 8 de dic.; antes 584147867379).
- Prueba real desde un teléfono: ✅ confirmada por el usuario (reserva, 50%, lista de espera y tarjeta al compartir).

## Cómo cambiar textos tú misma (sin programar)
1. Entra a https://github.com/realadsmarketing/workshop-landing/blob/main/src/content/workshop.ts
2. Toca el lápiz ✏️ (Edit this file).
3. Cambia solo el texto que está entre comillas "…". No borres comillas, comas ni llaves.
4. Toca "Commit changes…" y luego "Commit changes" otra vez.
5. Espera 1 a 2 minutos y recarga la página: se publica sola. Si algo sale mal, en la pestaña "Actions" verás una ❌ y la versión anterior sigue en línea.

## Falta
- Nada obligatorio. Ideas opcionales: después del 16 de dic., cambiar la reserva por "Anótate para la próxima edición".

## Publicidad (nuevo, en curso)
- Plan, ganchos y textos en `docs/PUBLICIDAD.md`. Presupuesto de $5 a $10 por día, ambos públicos, con Píxel de Meta.
- Ganchos aprobados (recomendación: 1, 3 y 5; 2 para urgencia).
- ✅ 14 piezas en `publicidad/piezas/` (carrusel de 7 + anuncios A, B y C en feed e historia + historia D), generadas con `publicidad/generar.js`.
- ✅ 4 guiones de videos cortos en `docs/GUIONES.md`.
- ✅ QR para la presentación del 11 de dic.: `publicidad/qr/` (QR suelto PNG 2000 px + SVG, y lámina 1920 × 1080). Lleva `utm_source=presentacion`. Probado con un lector de QR, también reducido.
- Siguiente: Píxel de Meta (variable `META_PIXEL_ID`) y lanzar la campaña.
- ✅ Grupo de WhatsApp de la lista de espera: botón "Únete al grupo" en la pantalla de confirmación (`workshop.listaEspera.grupo`, solo acepta enlaces chat.whatsapp.com). Se quitó la parte de rastreo del enlace.

## Farro Experience 2026 (presentación del 11 de dic.)
- `presentacion/Real ADS - Farro Experience 2026.pptx`: 32 láminas (Andrea 1–12, Ana 13–30, workshop 31, cierre 32), con notas del orador, transiciones y entradas automáticas. Respaldo en PDF.
- Generada con `presentacion/fuente/generar-presentacion.js` (pptxgenjs) + `animar.py`; recursos en `presentacion/assets/`.
- Guías publicadas en la landing: `public/guias/guia-sistema-atraccion-ventas.pdf` (Andrea, la envió el usuario) y `public/guias/guia-tu-2027-con-estrategia.pdf` (Ana, redactada a partir de la estructura del guion; fuente HTML en `presentacion/fuente/guia-ana.html`).
- QR: guía de Andrea, guía de Ana, workshop (utm_source=presentacion) e Instagram @realads.ve. Todos verificados con un lector de QR.
- Pendiente de confirmar: el nombre del workshop en el guion de Ana ("Empieza el año facturando…") frente al de la landing; "única agencia" (guía de Andrea) frente a "primera agencia" (landing).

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
- [x] Número de WhatsApp: 584165810101 (desde el 8 de dic.). El 0414-786-7379 sigue siendo solo el teléfono de Pago Móvil.
- [x] Fechas: 15 y 16 de diciembre, 2 horas cada día, hora de Venezuela.
- [x] Hora, precio, datos de pago, modalidad (Zoom), título aprobado, fotos.
- [x] Fecha límite del otro 50%: se mantiene "antes del inicio (15 de dic.)"; el usuario hace el seguimiento.
- [x] Nombres, roles, Instagram, contenido de aprendizaje, bonos, para quién es.
- [x] Enlace de Zoom por WhatsApp al confirmar pago (confirmado).
- [x] Testimonios y caso de éxito (sin nombres). Grabación 72 h confirmada.
