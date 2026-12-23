# Problemas Reales — sistema de diseño

Un solo estilo visual: **Neo-brutalista juvenil**. El atributo `data-tema="brutal"` está fijo en el `<html>` de todas las páginas; no hay selector ni preferencia guardada.

## Fundamentos

- **Modo:** Persuade / Experience. La portada tiene que entenderse en cinco segundos: problemas cotidianos, precios de liquidación, compra en línea con certificado de propiedad.
- **Retícula:** contenedor de 1280 px; hero a dos columnas (1.02fr / 0.98fr) que colapsa a una bajo 920 px; catálogo de 4 → 3 → 2 → 1 columnas; ficha y checkout a dos columnas que colapsan bajo 920 px; pasos de 4 → 2 → 1 columnas.
- **Radios:** esquinas rectas (0 px) en botones, tarjetas, inputs, chips y pasos. El logo es la única forma redondeada del sistema.
- **Foco:** contorno de 3 px con `outline-offset: 3px`, color `--focus: #2f5bff`. Controles con altura mínima de 40–48 px.
- **Movimiento:** marquesina continua del ticker, transiciones de hover/press con desplazamiento y sombra dura, toasts y confeti en Felicidades. Todo se apaga con `prefers-reduced-motion: reduce`.
- **Voz:** español latino neutro, humor seco y autocrítico. La interfaz no se autodescribe como broma, parodia o simulación ni usa “de mentira / imaginario / random” visibles: la ficción se sostiene con producto, precio y certificado. El descargo técnico y legal vive solo en la documentación interna.

## Paleta y tokens

- **Fondo crema:** `#FFF8E7`.
- **Tinta:** `#0B0B0B`; texto secundario `#3A372F`.
- **Naranja de acción:** `#FF4D00`; texto de acento accesible `#B92B00`.
- **Amarillo eléctrico:** `#FFE500`; **lima:** `#C6FF3D`; **azul:** `#2F5BFF`; **rosa:** `#FF9BD2`.
- **Superficies:** blanco `#FFFFFF` en tarjetas y checkout; `#FFF8E7` en el resto; fondos de sección azul, amarillo y crema.
- **Bordes:** 3 px sólidos en tinta. **Sombras:** duras, sin blur, de 3 a 9 px en tinta (`box-shadow: 6px 6px 0 #0B0B0B`).
- Los tokens viven en `public/assets/css/tema-brutal.css` bajo `[data-tema="brutal"]`.

## Tipografía

- **Titulares y display:** Anton (400), mayúsculas, `letter-spacing` entre 0 y 0.01em, `line-height` 0.9–1.1.
- **Cuerpo, UI, etiquetas y precios:** Archivo variable 100–900 + itálica.
- **Escala:** hero `clamp(3.4rem, 8.1vw, 8.3rem)`; títulos de sección `clamp(2.9rem, 5.9vw, 5.6rem)`; títulos de tarjeta 1.85rem; cuerpo 0.9–1.1rem.
- **Pasos ("Cómo funciona"):** tarjetas de color con número en caja naranja; el título `h3` siempre usa tinta oscura (`#0B0B0B`) sin heredar el crema del texto sobre fondo azul.

## Componentes

- **Ticker superior:** barra negra, texto amarillo, mayúsculas, desplazamiento continuo; se detiene con movimiento reducido. Avisos: envío digital inmediato, precios en USD, cupón TERAPIA, pago en línea, certificado de propiedad incluido.
- **Cabecera:** logo (marca naranja con burbuja de chat), wordmark Anton con “REALES” en bloque naranja, navegación en mayúsculas, botón de carrito naranja con contador amarillo y menú móvil.
- **Botones:** `.btn` + `.btn-primary` (naranja), `.btn-secondary` (lima), `.btn-add` (amarillo), `.btn-text`. Nombran la acción: “Ver la liquidación”, “Ir a pagar”, “Pagar $5.18”. Al hover se desplazan `-2px` y la sombra crece; al pulsar se hunden.
- **Tarjetas de producto:** borde de 3 px, sombra dura, cuerpo alternado en blanco, amarillo, lima y rosa según posición; badges de descuento y etiqueta; gancho; precio actual y tachado; botón Agregar.
- **Pasos:** tarjetas con sombra dura: 1 blanca, 2 rosa, 3 lima, 4 amarilla; número en caja naranja con borde; título y descripción en tinta.
- **Testimonios:** tres bloques con borde y sombra dura en blanco, lima y rosa.
- **Preguntas:** lista con borde superior de 3 px, `summary` en mayúsculas, signo `+` que rota a `×`.
- **Cierre:** sección negra con titular Anton gigante y botón amarillo con sombra naranja.
- **Pie:** negro; bloque de marca, navegación y “Acerca de Problemas Reales”. Cierra con la firma de autoría “Un proyecto de DOSe”, logo oficial en blanco/violeta enlazado a isdose.com y la línea “Ernesto Flames / isdose.com”. Sin selector de estilos.
- **Carrito:** `<dialog id="carrito" closedby="any">` con `showModal()`, `overscroll-behavior: contain`, cierre por botón/backdrop/Esc y fallback de light-dismiss para navegadores sin `closedby`.
- **Checkout:** tarjeta blanca con borde y sombra; resumen lima; aviso amarillo `.aviso-pedido`; autocompletado; validación nativa con `novalidate` + `checkValidity()` en JS, estados `:user-invalid`, `.intento-envio`, mensajes en español, `aria-invalid` y `aria-describedby` sincronizados; foco al primer campo inválido. Copy de tienda real: “Tus datos”, “Tarjeta de crédito o débito”, “Transferencia bancaria”, “Pago a plazos”, “Pagar $…”.
- **Felicidades:** titular Anton gigante, frase con resaltado amarillo, lista de propiedad, certificado blanco con borde y sombra, sello rojo, botones Compartir / Imprimir, confeti y caso de pedido inexistente.

## Archivos

- `public/assets/css/base.css` — reset, layout, componentes, responsive e impresión. Conserva estilos base de componentes y variables de respaldo.
- `public/assets/css/tema-brutal.css` — tokens y overrides del tema único.
- `public/assets/css/fuentes.css` — Anton y Archivo auto-hospedadas (woff2, subset latin).
- `public/assets/js/productos.js` — catálogo y cupones.
- `public/assets/js/tienda.js` — carrito, pedidos locales, toasts, tarjeta reutilizable y aplicación del tema único.
- `public/assets/js/inicio.js`, `producto.js`, `checkout.js`, `felicidades.js` — lógica por página.
- `public/assets/img/compartir-whatsapp.jpg` — imagen social exclusiva de vista previa de enlaces, en el mismo lenguaje brutalista.

## Accesibilidad y estados

- Foco visible, enlaces de salto, encabezados jerárquicos, nombres accesibles en botones e iconos decorativos ocultos.
- Estados: hover, foco, presionado, deshabilitado, agotado, carrito vacío, checkout vacío, búsqueda sin resultados, producto inexistente, pedido inexistente, error y éxito de cupón, validación de formulario.
- Contraste: tinta sobre crema/amarillo/lima/rosa/blanco; texto crema solo sobre negro, azul o naranja oscuro; ningún titular claro sobre tarjetas claras.
- Impresión: oculta cabecera, pie, confeti y acciones; simplifica el certificado a una columna.
