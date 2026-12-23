# Arte y procedencia

## Ilustraciones de producto

- **Modelo:** Seedream 5.0 Lite, usado a través de OpenRouter.
- **Resolución original:** 2048 × 2048 px (2K), JPG.
- **Entrega:** 900 × 900 px, WebP calidad 82, recortado con Pillow, en `public/assets/img/productos/`.
- **Fecha:** 2026-12-22.
- **Estilo común:** fotografía editorial conceptual, realista y táctil, luz de estudio suave, sombra direccional, grano fino, composición centrada, sin texto, sin logos, sin rostros completos; paleta saturada de revista (naranja rojo, azul cobalto, amarillo mantequilla, crema, rosa).

| Archivo | Prompt (resumen) |
| --- | --- |
| `mensaje-sin-responder.webp` | Primer plano de un smartphone boca arriba sobre una mesa con una burbuja de chat vacía flotando y una taza de café; fondo naranja rojo intenso. |
| `reunion.webp` | Silla vacía en una sala de reuniones frente a una mesa larga, taza de café humeante y libreta cerrada; fondo azul cobalto. |
| `domingo-6pm.webp` | Sala en penumbra de domingo, luz dorada y violeta por la ventana, sofá con manta y reloj analógico marcando las 6. |
| `olvidar-habitacion.webp` | Pasillo minimalista con puerta entreabierta y un cargador tirado en la alfombra; luz cálida. |
| `grupo-whatsapp.webp` | Vista cenital de varios teléfonos formando un círculo sobre mesa de madera, pantallas oscuras y burbujas vacías; fondo amarillo. |
| `reenviar-error.webp` | Mano con manguito alejándose de un teléfono con burbujas de notificación rojas; fondo rosa coral. |
| `microsueno.webp` | Escritorio de oficina con silla inclinada hacia atrás, monitor azul, taza y papeles; fondo azul profundo. |
| `tu-tambien.webp` | Dos tazas para llevar en la barra de una cafetería y una mano saludando tímidamente; fondo crema y mostaza. |
| `llamada-entrante.webp` | Teléfono fijo retro naranja vibrando sobre una mesa de madera con taza y llaves; fondo verde menta. |
| `cajero-algo-mas.webp` | Cinta de caja registradora con un artículo de impulso y un recibo largo en espiral; fondo azul cielo. |
| `que-comemos.webp` | Mesa de centro con menús arrugados, teléfono y caja de pizza entreabierta; fondo rojo vino. |
| `foto-mala.webp` | Fotos instantáneas esparcidas, una borrosa por el flash, junto a una cámara; fondo morado intenso. |

### Notas de producción

Los nombres, textos, territorios, copys y el manual de marca se autoraron directamente para este proyecto. Las ilustraciones se generaron con IA y se editaron localmente (recorte cuadrado 900 × 900 px y conversión a WebP).

## Marca y gráficos propios

- `public/assets/img/logo-mark.svg`: logotipo vectorial original (burbuja de conversación con tres puntos dentro de una etiqueta naranja).
- `public/assets/img/dose-logo.webp`: logotipo oficial de DOSe (wordmark blanco + cuadrado violeta, 640 × 255 px, WebP con transparencia), copiado de los assets de <https://isdose.com> para la firma de autoría del pie.
- `public/assets/img/compartir-whatsapp.jpg`: imagen social **exclusiva para vistas previas de enlaces** (WhatsApp, Open Graph y Twitter), 1200 × 630 px, JPG progresivo de ~135 KB. Se compone con Pillow en estética brutalista (fondo crema `#FFF8E7`, ticker negro, Anton en mayúsculas, bloque naranja, fotos de producto con marcos negros y sombra dura) para que el mensaje “TUS PROBLEMAS ESTÁN EN OFERTA.” y el precio “desde $0.59” se lean incluso en miniatura. No se muestra dentro de la página. Reemplaza al antiguo `og-image.png`, que se retiró para evitar cachés viejas en WhatsApp.

## Tipografías

Auto-hospedadas en `public/assets/fonts/` (subsets latin, woff2):

- **Anton** — titulares y display del tema Brutalista.
- **Archivo** — variables normal e itálica — cuerpo, UI y precios.

Ambas provienen de Google Fonts bajo SIL Open Font License 1.1. Las fuentes de los temas retirados (Bodoni Moda y Unbounded) ya no se incluyen en `public/assets/fonts/`.
