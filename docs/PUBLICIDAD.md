# Plan de publicidad — Workshop "Cierra el año con un sistema para vender más"

**Decisiones:** presupuesto de $5 a $10 por día · público: asesores que empiezan y asesores estancados · con Píxel de Meta.
**Fechas:** lanzar a más tardar el 7 de diciembre; el workshop es el 15 y 16 de diciembre.

## Reglas para los textos
- Hablar del dolor sin señalar a la persona ("Si sientes que…", no "¿Eres un asesor que no vende?"), porque Meta rechaza anuncios que dan a entender rasgos personales.
- Solo datos reales: +200 asesores formados, 6 años, primera agencia de marketing inmobiliario de Venezuela, el video con IA (368 me gusta, 305 comentarios, 344 compartidos).
- Nada de promesas de resultados ("vende en 7 días", "duplica tus ingresos").

## Ganchos (ángulos de venta)
| # | Gancho (texto grande de la imagen) | Subtítulo | Dolor o necesidad |
|---|---|---|---|
| 1 | Publicas todos los días… y nadie te escribe. | No te faltan ganas. Te falta estrategia. | Contenido sin resultados |
| 2 | Mientras otros se van de vacaciones, los que lideran ya planifican enero. | Empieza el 2027 facturando. | Urgencia de diciembre |
| 3 | No te faltan propiedades. Te falta un sistema. | Marca personal + contenido + embudo de ventas. | Falta de un método |
| 4 | Ya publicas, pero tus números no se mueven. | Lo que te trajo hasta aquí no te lleva al siguiente nivel. | Crecimiento estancado |
| 5 | $9,99. Menos que un almuerzo. | Puede cambiar cómo empiezas tu 2027. | Precio frente a valor |
| 6 | +200 asesores inmobiliarios ya lo aplican. | De la primera agencia de marketing inmobiliario de Venezuela. | Confianza |
| 7 | Deja de pasar horas pensando qué publicar. | Prompts de IA + guías + plan de contenido. | Falta de tiempo |

**Recomendación**
- Carrusel: abre con el gancho 1.
- 3 anuncios de una imagen para probar cuál vende más: ganchos 1, 3 y 5.
- Historia de urgencia para el cierre de la campaña (12 al 14 de diciembre): gancho 2.

## Carrusel (7 láminas de 1080 × 1350)
1. **Publicas todos los días… y nadie te escribe.** → "Desliza →"
2. Fotos de propiedades, precio, "info al DM"… y silencio. **No es falta de ganas.**
3. **El error:** publicar sin un sistema. Sin estrategia, el algoritmo no te muestra y la gente no te recuerda.
4. **La solución:** un sistema. Marca personal + contenido estratégico + embudo de ventas.
5. **En 2 días aprenderás a:** posicionar tu marca · crear contenido que la gente sigue · armar un embudo que multiplique tus cierres · planificar tus metas.
6. **Quiénes te enseñan:** Ana Bello y Andrea Isabella López · primera agencia de marketing inmobiliario de Venezuela · +200 asesores formados.
7. **Workshop en vivo por Zoom** · 15 y 16 de dic · 5 a 7 pm · ~~$27~~ **$9,99** · Grabación por 72 h · "Reserva tu cupo: enlace en la bio".

## Texto del anuncio (base)
> Si sientes que publicas sin una estrategia clara, esto es para ti. 👇
> En 2 días te enseñamos a posicionar tu marca personal, crear contenido que la gente quiere seguir y armar un embudo de ventas para tu negocio inmobiliario.
> 📅 15 y 16 de diciembre · 5:00 a 7:00 pm (Venezuela) · En vivo por Zoom
> 💰 $9,99 (antes $27) · Puedes reservar con el 50%
> 👉 Reserva tu cupo en el enlace.

- **Titular:** Cierra el año con un sistema para vender más
- **Botón:** Más información (lleva a la landing)

## Medición
- Enlaces con UTM por pieza: `?utm_source=meta&utm_medium=paid&utm_campaign=workshop-dic&utm_content=<pieza>`.
- Píxel de Meta: `PageView` al entrar; `Lead` en los botones "Enviar comprobante" y en la lista de espera. El ID va en la variable de GitHub Actions `META_PIXEL_ID`.

## Piezas listas (`publicidad/piezas/`)
| Archivo | Uso | Enlace para el anuncio (con UTM) |
|---|---|---|
| carrusel-1 … carrusel-7 | Carrusel en el feed (1080 × 1350) | `https://realadsmarketing.github.io/workshop-landing/?utm_source=meta&utm_medium=paid&utm_campaign=workshop-dic&utm_content=carrusel` |
| anuncio-A-feed / anuncio-A-historia | Gancho 1: "nadie te escribe" | `…&utm_content=anuncio-a` |
| anuncio-B-feed / anuncio-B-historia | Gancho 3: "te falta un sistema" | `…&utm_content=anuncio-b` |
| anuncio-C-feed / anuncio-C-historia | Gancho 5: "$9,99" | `…&utm_content=anuncio-c` |
| historia-D-urgencia | Gancho 2: urgencia (12 al 14 de dic.) | `…&utm_content=historia-d` |

Para cambiar un texto: edita `publicidad/generar.js` y corre `node publicidad/generar.js` (o pídeselo a Claude).
Guiones para videos: `docs/GUIONES.md`.
