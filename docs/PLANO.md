# Promoción Workshop Landing

> Plano generado con Arquitecto IA · Creadores Digitales IA. Pégalo completo en Claude Code, dentro de una carpeta nueva y vacía.

## 0. Cómo vamos a trabajar (léelo antes de escribir código)

Hola, Claude. Quiero construir el proyecto que se describe abajo y **soy principiante**: nunca he programado, así que explícame todo como a alguien que empieza de cero. Quiero que seas mi desarrollador senior y mi mentor al mismo tiempo. Estas reglas valen para todo el proyecto:

**Ritmo y comunicación**
1. Trabaja por las fases de la sección 8, una a la vez. No empieces la siguiente hasta que yo te diga "sigue".
2. Antes de cada fase dime en 2 o 3 líneas qué vas a hacer y por qué. Al terminarla dime qué quedó listo, cómo lo pruebo yo (qué abrir, qué tocar y qué debería ver) y qué sigue.
3. Háblame en español sencillo. Si usas una palabra técnica, explícala en una frase la primera vez.
4. Si algo de este plano no está claro o hay una decisión que me toca, pregúntame con opciones concretas y tu recomendación, en vez de adivinar.

**Cuando necesites que yo haga algo**
5. Hay cosas que solo puedo hacer yo: crear cuentas, iniciar sesión, pagar, verificar mi correo o copiar claves. Cuando llegue ese momento, detente y dame instrucciones numeradas: el enlace exacto, qué botón tocar, qué opción elegir y qué debo ver en pantalla al terminar. Espera mi confirmación antes de seguir.
6. Nunca me pidas que pegue contraseñas, claves o tokens en este chat. Dime el nombre exacto de la variable y que la pegue yo en el archivo `.env.local`. Tú solo verificas que exista, sin mostrar su valor.
7. Si hace falta instalar algo en mi computadora (Node.js, Git u otra herramienta), primero revisa si ya lo tengo y, si falta, dame el enlace oficial y los pasos para mi sistema operativo.

**Calidad y seguridad**
8. Usa primero opciones gratuitas (los planes gratis de Vercel, Supabase y similares). Si algo va a costar dinero, avísame antes, con el precio y una alternativa.
9. Seguridad desde el principio: las claves solo en variables de entorno (con `.env.local` en `.gitignore`) y nunca en el código que corre en el navegador; valida en el servidor todo lo que envíe un usuario; si hay cuentas, cada persona solo puede ver y cambiar lo suyo (por ejemplo, con RLS en Supabase); las contraseñas y los pagos siempre con un servicio especializado, nunca hechos a mano.
10. Prueba cada parte antes de decir que funciona: corre el proyecto, revisa que no haya errores en la terminal ni en la consola del navegador y que se vea bien en el celular.
11. Si aparece un error, explícame en una frase qué pasó y arréglalo tú. No me pidas editar código a mano salvo que no haya otra forma.
12. Guarda el avance con Git: un commit con un mensaje claro al cerrar cada fase.

**Memoria del proyecto**
13. Crea `PROGRESS.md` en la raíz con la fase actual, lo hecho, lo que falta, las decisiones tomadas y lo que está pendiente de mi parte. Actualízalo al cerrar cada fase. Si en otra sesión te escribo "continúa", lee primero `PROGRESS.md` y `docs/PLANO.md` y sigue desde ahí.
14. Guarda este plano completo en `docs/PLANO.md` al empezar, para no perderlo.

## 1. Visión del proyecto
Una landing one-page para promocionar un workshop de bajo costo dirigido a asesores inmobiliarios. Resuelve mostrar toda la información clave en una sola vista y permitir que el visitante reserve su cupo enviando un mensaje directo a WhatsApp Business. Éxito de la v1: visitante llega, lee resumen + fecha/hora sin scroll y puede tocar un botón para abrir WhatsApp con un mensaje prellenado.

## 2. Para quién es
- Visitante (asesor inmobiliario): lee la propuesta, ve fecha/hora, beneficios y preguntas frecuentes; puede abrir WhatsApp para reservar.
- Organizador (propietario de la landing): edita textos y activos (logo/colores) localmente y recibe los mensajes en su número de WhatsApp Business.
- Administrador técnico (opcional): despliega el sitio en Vercel y mantiene variables de entorno (clave de WhatsApp Cloud API si se usa para enlaces avanzados). En la v1 no necesita panel de administración.

## 3. Funciones
**Versión 1 (imprescindible)**:
- One-page responsive con primeras secciones visibles sin scroll: título, resumen, fecha y hora.
- Botón “Reservar por WhatsApp” que abre WhatsApp Business (en móvil app o en web) con mensaje prellenado que incluye: nombre del workshop, fecha y una plantilla de interés.
- Sección de contenido: agenda corta (3 puntos), beneficios (3 bullets), preguntas frecuentes (3 preguntas).
- Footer con logo y colores provistos.
- Seguridad mínima: validación del texto del mensaje antes de abrir WhatsApp (evitar inyección), variables de entorno para número de WhatsApp y plantilla.
**Para después**:
- Formulario interno de reserva con almacenamiento en base de datos y correo de confirmación.
- Panel de administración para editar contenido.
- Pago en la landing y gestión automática de cupos.
- Seguimiento analítico avanzado o A/B testing.

## 4. Pantallas y recorrido
Pantallas / rutas (one-page):
- Home / Landing: encabezado con logo, título principal, resumen de 1 frase visible sin scroll, fecha y hora, botón “Reservar por WhatsApp”; debajo: agenda, beneficios, FAQ, call-to-action final, footer.
- Ruta estática /gracias (opcional para compartir después de enviar WhatsApp): mensaje que explica “Envíanos por WhatsApp” y recordatorio de número.
Qué contiene cada parte:
- Encabezado: logo (lado izquierdo), menú minimal (anclas internas), botón “Reservar” visible.
- Hero (primera vista sin scroll): Título (nombre workshop), subtítulo resumen (1 línea), Fecha y hora en formato visible, CTA “Reservar por WhatsApp”.
- Agenda: 3 bloques con icono, título y 1 línea de texto.
- Beneficios: 3 bullets cortos.
- FAQ: 3 preguntas expandibles (accesible).
- CTA final: mismo botón de reserva y texto que recuerda cupos limitados.
- Footer: logo, redes (opcional), contacto.
Recorrido principal (visitante):
1. Llega a la landing y ve el hero con resumen + fecha/hora sin hacer scroll.
2. Toca “Reservar por WhatsApp”.
3. Se abre WhatsApp (app o web) con número del organizador y mensaje prellenado: “Hola, quiero reservar mi cupo para [NOMBRE_WORKSHOP] el [FECHA]. Mi nombre es: [por definir].”
4. Visitante edita si quiere y envía; organizador recibe el mensaje en su WhatsApp Business y coordina la reserva manualmente.

## 5. Datos que guarda
v1 no guarda datos en servidor: el flujo de reservas es por WhatsApp Business, por eso no hay base de datos ni almacenamiento. Razón: mantiene la implementación simple para un principiante y evita manejar pagos o RLS. Si en el futuro se quiere guardar reservas, añadir una tabla "reservas" con campos: id (string), nombre (string), teléfono (string), workshop_id (string), created_at (datetime), estado (string); permisos: solo admins pueden ver y cambiar.

## 6. Tecnología
- Next.js (App Router) con TypeScript: plantilla moderna, buen soporte en Vercel; recomendado por defecto.
- Tailwind CSS: rápido para estilos responsivos y móviles primero.
- Despliegue en Vercel: integrable con GitHub y desplegable gratis para una landing.
- WhatsApp Business: usar enlace wa.me o la API de WhatsApp Cloud de Meta según necesidad; en v1 usar el enlace prellenado (wa.me/PHONE?text=...) para evitar complicar con una API. Razón: enlace es simple y funciona en móvil/desktop.
- Resend: no necesario en v1 (no se envían correos). No agregar.
- Supabase: no usar en v1 (no hay almacenamiento). Se sugiere más adelante si se quiere registrar reservas.
- IA: no necesario. Si se quisiera generar textos automáticos, usar API de proveedor con clave en .env.local y aviso de costo.
- Correos y pagos: no aplican en v1; preguntar si desea cobrar en la landing antes de elegir pasarela.

## 7. Diseño
Dirección visual: profesional y confiable, tono directo para asesores inmobiliarios.
- Paleta: primario #0F62FE (azul vivo), secundario #0B5ED7 (azul oscuro), acento #F6A623 (naranja), fondo #F8FAFF (muy claro), texto #0B1B2B.
- Tipografías: Inter (Google Fonts) para títulos y cuerpos; Montserrat para el título principal si se desea más carácter.
- Sensación: limpio, profesional, confianza y acción inmediata.
- Componentes clave: Hero con fecha/hora en badge, CTA grande con icono de WhatsApp (verde #25D366), tarjetas de agenda, bullets con iconos, acordeón accesible para FAQ.
- Móvil primero: botones con mínimo 44px de altura, contraste WCAG AA, tamaños de fuente legibles (título 22-28px en móvil), espaciado táctil.
- Animaciones: microinteracciones sutiles (hover y focus en botones, transición en accordión de FAQ).

## 8. Plan de construcción por fases
### Fase 0: Preparación
Objetivo: crear el proyecto y ver la primera página en Vercel.
Tareas:
- Crear repositorio en GitHub.
- Inicializar Next.js + TypeScript con Tailwind.
- Poner logo y colores en assets.
- Hacer primer deploy a Vercel (con un commit).
Lo que necesito de ti: cuenta de GitHub (gratis) y cuenta de Vercel (gratis). Variables a poner en .env.local: WHATSAPP_PHONE=[por definir: número en formato internacional sin +] (opcional en v1).
Listo cuando: la URL de Vercel carga y muestra "Hello" o la estructura inicial del sitio.

### Fase 1: Hero y CTA funcional
Objetivo: tener la vista principal con CTA que abre WhatsApp.
Tareas:
- Implementar Hero con título, resumen, badge de fecha/hora y CTA.
- Implementar enlace wa.me con mensaje prellenado usando WHATSAPP_PHONE y texto seguro.
- Asegurar que la primera vista no requiera scroll en móviles comunes.
Lo que necesito de ti: logo, colores (ya los tienes), texto del resumen y fecha/hora exacta (fase 1). Variables: WHATSAPP_PHONE en .env.local.
Listo cuando: al abrir la URL en móvil, el hero aparece sin scroll y el botón abre WhatsApp con el mensaje.

### Fase 2: Contenido secundario (agenda, beneficios, FAQ)
Objetivo: añadir contenido informativo que convenza.
Tareas:
- Añadir sección Agenda (3 puntos), Beneficios (3 bullets) y FAQ con accordiones accesibles.
- Ajustes de diseño y tipografías.
Lo que necesito de ti: textos para agenda, beneficios y 3 preguntas frecuentes (fase 2).
Listo cuando: las secciones están visibles y el acordeón funciona (expandir/colapsar).

### Fase 3: Accesibilidad y móvil
Objetivo: asegurar buena experiencia en móviles y accesibilidad básica.
Tareas:
- Revisar contraste, tamaños de toque, focus states y roles ARIA en accordión.
- Pruebas en varios tamaños de pantalla y correcciones.
Lo que necesito de ti: validación visual y aprobación del look o feedback de cambios (fase 3).
Listo cuando: pasa cheques básicos de accesibilidad (contraste y tamaño de botones) y se ve bien en móvil.

### Fase 4: Optimización y SEO básico
Objetivo: preparar la landing para búsqueda y compartir.
Tareas:
- Meta tags Open Graph y Twitter (imagen con logo y título).
- Optimizar imágenes y performance.
Lo que necesito de ti: texto meta (título y descripción corta) y imagen de social preview (fase 4).
Listo cuando: la página muestra meta tags y el Lighthouse móvil/desktop está por encima de 80.

### Fase 5: Publicación y pruebas finales
Objetivo: activar la landing en producción y comprobar reservas por WhatsApp.
Tareas:
- Revisión final, deploy en Vercel (dominio personalizado si aplica).
- Prueba end-to-end: visita, abrir WhatsApp y enviar mensaje de prueba.
Lo que necesito de ti: si quieres dominio propio, acceso para añadir DNS en tu proveedor (fase 5). Confirmación del número de WhatsApp correcto.
Listo cuando: pruebas de reserva por WhatsApp funcionan y la landing está publicada en el dominio final.

## 9. Lo que vas a necesitar de mí
- Logo y paleta (fase 0, gratis si ya tiene los archivos). Formatos: SVG/PNG.
- Texto del hero: título, resumen de 1 línea, fecha y hora exacta (fase 1, gratis).
- Mensaje prellenado para WhatsApp (plantilla): ejemplo "Hola, quiero reservar mi cupo para [NOMBRE_WORKSHOP] el [FECHA]. Mi nombre es: " (fase 1, gratis).
- Número de WhatsApp Business en formato internacional sin + (ej. 54911xxxxxxx) (fase 1, gratis si ya tienes cuenta de WhatsApp Business).
- Textos para agenda, beneficios y 3 FAQ (fase 2, gratis).
- Cuenta de GitHub (para conectar repo) (fase 0, gratis).
- Cuenta de Vercel para deploy (fase 0, gratis; para dominio personalizado el dominio puede ser de pago).
- Imagen para social preview (1200x630) y meta title/description (fase 4, gratis).
- Si quieres dominio propio: datos del registrador o acceso para añadir DNS (fase 5, pago si compras dominio).
- Si luego quieres guardar reservas o enviar correos: cuenta de Supabase o Resend y claves (esto es para futuras fases; no necesario en v1).
