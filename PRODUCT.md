# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Sitio estático sin build: HTML, CSS y JavaScript del navegador. Catálogo editable en un archivo (`public/assets/js/productos.js`), carrito y pedidos locales en `localStorage`. Deploy automático con GitHub Actions al hacer push a `main`; la configuración de infraestructura y credenciales vive fuera del repositorio. La decisión de stack quedó delegada por el usuario ("nada de stacks rebuscados").

## Users

Jóvenes adultos latinoamericanos que reconocen el humor en sus dramas cotidianos y quieren compartir o regalar la broma. Llegan desde redes o un enlace (a menudo WhatsApp), exploran el catálogo en el celular y completan una compra simbólica para llegar a la página de FELICIDADES.

## Product Purpose

Ecommerce deadpan de problemas reales de la vida diaria a precios irrisorios en USD, con descuentos visibles, fichas de producto, carrito y checkout. El clímax es una página de felicitación que nombra al comprador dueño del problema y le recuerda que puede preocuparse por cosas que sí valgan la pena. El checkout es una simulación local sin cobros ni envíos, aunque la interfaz pública no lo anuncia como tal.

## Positioning

No es una tienda de chistes genéricos: cada problema se presenta como un producto de ecommerce creíble, con nombre específico, gancho, descripción, SKU, stock, precio tachado y certificado de propiedad. La ficción se sostiene sola: el copy visible evita autodescribirse como parodia, simulación, “de mentira”, “imaginario” o “random”.

## Operating Context

Sitio público en `https://problemasrealesstore.isdose.com`. Se edita desde GitHub (`isDOSe/problemas-reales`); cada push a `main` publica vía Actions. El catálogo debe poder ampliarse tocando un solo archivo. El estilo visual es único: **Neo-brutalista juvenil**, fijo en todas las páginas; no hay selector de temas ni preferencia guardada. La vista previa al compartir enlaces usa una imagen propia exclusiva para WhatsApp.

## Capabilities and Constraints

- 12 productos iniciales con imagen propia, categoría, gancho, descripción, precio actual, precio anterior, stock, SKU y lista de "incluye".
- Catálogo con búsqueda, filtro por categoría, ordenamiento y estado vacío.
- Página de producto con selección de cantidad, añadir al carrito, compra directa y productos relacionados.
- Carrito persistente en `localStorage`, con cantidades, subtotal, ahorro y eliminación.
- Checkout con validación accesible, botón **Autocompletar datos**, cupón `TERAPIA`, tres métodos de pago y resumen del pedido.
- Página `/felicidades/` con certificado de propiedad, confeti, compartir, imprimir y caso de pedido inexistente.
- Sin backend, sin pasarela de pagos, sin analítica ni cookies de terceros. Los datos del formulario (incluidos los campos de tarjeta) nunca se envían ni se guardan; solo el pedido resumido queda en `localStorage`.
- Imagen social `compartir-whatsapp.jpg` (1200 × 630) usada solo como `og:image` / `twitter:image`.
- Deploy automático y `.github/workflows/deploy.yml`; credenciales fuera del repositorio.

## Brand Commitments

- Nombre: **Problemas Reales**.
- Idioma: español latino neutro con humor seco y autocrítico.
- Tono visual juvenil, moderno y atractivo; un solo estilo **Neo-brutalista** (sin selector ni temas alternativos).
- Logo, marca e imagen de compartición creados para el proyecto; no se usan marcas ajenas.
- Los testimonios son personajes ficticios y las cifras forman parte de la ficción; no deben presentarse como evidencia real en documentación interna aunque la interfaz no los etiquete como inventados.

## Evidence on Hand

- 12 imágenes de producto generadas con IA para este proyecto y guardadas en `public/assets/img/productos/` (ver `docs/ARTE.md`).
- Logotipo vectorial propio en `public/assets/img/logo-mark.svg`.
- Imagen social propia en `public/assets/img/compartir-whatsapp.jpg`.
- Tipografías auto-hospedadas: Anton y Archivo (SIL Open Font License).
- No hay clientes, ventas, reseñas ni credenciales reales; no deben presentarse como reales.

## Product Principles

1. La broma se entiende en los primeros cinco segundos: problemas cotidianos, precios de liquidación, compra en línea.
2. El acabado de ecommerce es realista y deadpan; el copy visible no explica el gag ni pide “datos de mentira”.
3. Agregar un producto debe ser editar una entrada del catálogo y sumar su imagen.
4. El humor es seco y reconocible; nunca cruel con personas ni con la salud mental.
5. Todo funciona en el celular, con teclado, con movimiento reducido y con una vista previa de enlace legible en WhatsApp.
