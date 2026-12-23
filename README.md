# Problemas Reales

Tienda-parodia estática de problemas cotidianos a precios de liquidación en USD. Eliges tu drama, lo pagas en línea y al final una página de **FELICIDADES** te nombra propietario oficial del problema y te recuerda que puedes preocuparte por cosas que sí valgan la pena.

- **En vivo:** <https://problemasrealesstore.isdose.com>
- **Repo:** <https://github.com/isDOSe/problemas-reales>
- **Stack:** HTML, CSS y JavaScript del navegador. Sin build, sin backend, sin dependencias npm.
- **Deploy:** automático con GitHub Actions al hacer push a `main`.

> El checkout es una simulación local: no se cobra dinero real, no se envían productos ni correos y los pedidos viven solo en `localStorage`. La interfaz pública mantiene la ficción y no se autodescribe como simulacro.

---

## 1. Ver la tienda en local

Desde la raíz del repo:

```powershell
python -m http.server 4173 -d public
```

Abre <http://127.0.0.1:4173/>. No uses `file://` para las pruebas completas: las rutas (`/producto/`, `/checkout/`, `/felicidades/`) están pensadas para servirse desde la raíz del dominio.

Flujo para probar la compra completa:

1. En la portada agrega uno o varios problemas al carrito.
2. Abre el carrito (cabecera) y pulsa **Ir a pagar**.
3. En checkout pulsa **Autocompletar datos** o escribe los tuyos (nada sale del navegador).
4. Opcional: aplica el cupón `TERAPIA` (10 % menos).
5. Pulsa **Pagar $…**. Llegarás a `/felicidades/?orden=…` con tu certificado, confeti y botón para imprimir o compartir.

Pruebas rápidas de estados:

- Checkout vacío: entra a `/checkout/` sin nada en el carrito.
- Problema inexistente: `/producto/?id=no-existe`.
- Pedido inexistente: `/felicidades/?orden=NOEXISTE`.
- Formulario inválido: en checkout pulsa Pagar con campos vacíos o mal escritos; los errores salen en español y el foco va al primer campo inválido.

---

## 2. Agregar o editar problemas

Todo el catálogo vive en **`public/assets/js/productos.js`**.

Para agregar un producto:

1. Copia un bloque `{ ... }` de `window.PROBLEMAS_REALES_PRODUCTOS` y pégalo antes del `];` final.
2. Cambia como mínimo `id` (único, en minúsculas, sin espacios ni tildes), `nombre`, `sku`, `precio`, `stock` y `descripcion`.
3. Guarda una imagen cuadrada en `public/assets/img/productos/` con el nombre `<id>.webp` (recomendado: 900 × 900 px, WebP calidad 80–84, menos de 80 KB). Usa la misma ruta en el campo `imagen`.
4. Ajusta `etiqueta` a `null` si no quieres distintivo, o a un texto corto (“Más vendido”, “Últimas unidades”, etc.).
5. Sube el número de versión de los assets (ver más abajo), haz commit y push.

El producto aparece automáticamente en portada, búsqueda, filtros, página propia, relacionados, carrito y checkout. Los filtros de categoría se crean solos con las categorías presentes en el catálogo.

### Campos del catálogo

| Campo | Tipo | Notas |
| --- | --- | --- |
| `id` | texto | Identificador único; se usa en `/producto/?id=…` y en el carrito. |
| `nombre` | texto | Título visible. |
| `gancho` | texto | Frase corta de tarjeta y ficha. |
| `descripcion` | texto | Párrafo de la ficha (2–3 frases). |
| `categoria` | texto | Crea o reutiliza un chip de filtro. |
| `precio` | número | Precio actual en USD. |
| `precioAntes` | número o `null` | Precio tachado; calcula el % de descuento. |
| `stock` | entero | Limita las unidades del carrito; `0` muestra “Agotado”. |
| `sku` | texto | Referencia visible en la tarjeta y la ficha. |
| `etiqueta` | texto o `null` | Distintivo opcional sobre la imagen. |
| `nivel` | entero 1–5 | Nivel de preocupación en la ficha. |
| `incluye` | lista de textos | Viñetas de “Esto es lo que te llevas”. |
| `imagen` | ruta | Relativa a `public/`, por ejemplo `assets/img/productos/mi-problema.webp`. |
| `alt` | texto | Descripción de la imagen para accesibilidad. |

### Cupones

En el mismo archivo, `window.PROBLEMAS_REALES_TIENDA.cupones` define los códigos activos. El código es la clave (se escribe en mayúsculas) y acepta `descuento` (0–1) y `mensaje`. El cupón actual es `TERAPIA` (0,10). Para agregar otro:

```js
OTROCODIGO: { descuento: 0.15, mensaje: "15% menos por ser quien eres." }
```

### Imágenes

- Formato final: WebP cuadrado 900 × 900 px en `public/assets/img/productos/`.
- Las ilustraciones se generaron con IA para este proyecto; la procedencia está en [`docs/ARTE.md`](docs/ARTE.md).
- Las fuentes de producto son responsabilidad de quien edita el catálogo; conviene mantener el mismo estilo fotográfico para que la tienda se vea coherente.

---

## 3. Estilo visual único

La tienda usa un solo estilo: **Neo-brutalista juvenil**. No hay selector de estilos ni preferencia guardada.

- `data-tema="brutal"` está fijo en el `<html>` de las cinco páginas.
- `public/assets/css/tema-brutal.css` — tokens y overrides: Anton + Archivo, crema/negro/naranja/amarillo/lima/azul/rosa, bordes de 3 px y sombras duras.
- `public/assets/css/base.css` — reset, layout, componentes y responsive.
- `public/assets/css/fuentes.css` — Anton y Archivo auto-hospedadas (subsets latin, woff2).

El pie incluye la firma de autoría **“Un proyecto de DOSe”** con el logo oficial enlazado a <https://isdose.com>.

---

## 4. Arquitectura de archivos

```
.
├─ .github/workflows/deploy.yml   # Publicación automática
├─ public/                        # ÚNICA carpeta que se publica
│  ├─ index.html                  # Portada y catálogo
│  ├─ producto/index.html         # Ficha: /producto/?id=<slug>
│  ├─ checkout/index.html         # Checkout: /checkout/
│  ├─ felicidades/index.html      # Certificado: /felicidades/?orden=<ref>
│  ├─ 404.html                    # Página de error 404
│  ├─ .htaccess                   # Cabeceras, MIME y ErrorDocument
│  ├─ robots.txt / sitemap.xml
│  └─ assets/
│     ├─ css/ (fuentes, base, tema-brutal)
│     ├─ fonts/ (Anton y Archivo woff2)
│     ├─ img/ (logo, dose-logo.webp, compartir-whatsapp.jpg, productos/*.webp)
│     └─ js/ (productos, tienda, inicio, producto, checkout, felicidades)
├─ docs/ARTE.md                   # Procedencia de imágenes, fuentes y marca
├─ DESIGN.md / PRODUCT.md         # Decisiones de diseño y producto
└─ README.md
```

- No hay paso de compilación: se edita y se sube.
- Las cabeceras y el pie están repetidos en cada página para que el sitio funcione sin JavaScript de renderizado.
- `tienda.js` inyecta el cajón de carrito y los toasts en todas las páginas.
- Carrito (`pr_carrito_v1`), última orden (`pr_ultima_orden`) y órdenes (`pr_ordenes_v1`, últimas 10) se guardan solo en `localStorage`.

### Caché y versiones de assets

Los assets se enlazan con `?v=2026-12-22-16` porque el hosting y la CDN los cachean de forma agresiva. **Cada vez que cambies CSS, JS o una imagen existente**, sube el número en todas las páginas:

```powershell
# Cambia 2026-12-22-16 por la nueva versión en los HTML
(Get-ChildItem public -Recurse -Filter *.html) | ForEach-Object {
  (Get-Content $_.FullName -Raw).Replace('2026-12-22-16', '2026-12-23-1') | Set-Content $_.FullName -Encoding utf8 -NoNewline
}
```

Las imágenes nuevas con nombre nuevo no necesitan cambiar `?v=`. El deploy purga la caché de la CDN después de publicar; los navegadores que ya tengan un asset viejo solo lo pedirán de nuevo si cambia la URL (`?v=`).

### Imagen para compartir en WhatsApp

Todas las páginas usan `public/assets/img/compartir-whatsapp.jpg` (1200 × 630, JPG, ~135 KB) como `og:image` y `twitter:image`, con título, descripción, tipo, dimensiones y texto alternativo. Es una pieza exclusiva para vistas previas de enlaces: no se muestra dentro de la tienda. Si cambias la imagen, usa un nombre de archivo nuevo o actualiza las etiquetas `<meta property="og:image">` de las cinco páginas para saltar la caché de WhatsApp. Los detalles de arte están en `docs/ARTE.md`.

---

## 5. Deploy

El sitio se publica automáticamente con **GitHub Actions** en cada push a `main` o al lanzar el workflow manualmente.

La configuración sensible de infraestructura (accesos, credenciales, rutas del servidor y secretos) vive **fuera de este repositorio**, en la configuración de GitHub y del entorno de producción. Para colaborar no necesitas acceso al servidor: trabaja en una rama y abre un pull request.

---

## 6. Decisiones y límites

- **Sin backend:** todo es estático; no hay base de datos, login ni pagos reales. El “certificado” es un recibo local.
- **Privacidad:** no hay analítica, cookies de terceros ni envío de datos. Lo que escribes en checkout no sale de tu navegador.
- **Accesibilidad:** HTML semántico, enlaces de salto, foco visible, `dialog` nativo con cierre por Esc/backdrop y fallback de light-dismiss, validación con mensajes de texto, `aria-invalid`/`aria-describedby`, marquesina detenida con `prefers-reduced-motion`.
- **Humor:** los testimonios y las cifras son ficticios, aunque la interfaz pública no los etiquete como inventados; esa decisión de copy es deliberada para que la ficción se sostenga sola. No sustituye apoyo psicológico real.
- **Copy del checkout:** la interfaz usa lenguaje de tienda real (“Pagar $…”, “Tus datos”, “Tarjeta de crédito o débito”), sin “de mentira”, “imaginario”, “simulación” ni “random” visibles. La lógica sigue siendo 100 % local: no hay red, cobro ni envío de datos.
- **Imágenes:** generadas con IA para este proyecto; detalle en `docs/ARTE.md`.

---

## 7. Créditos y licencias

- Código y textos: proyecto **Problemas Reales**.
- Ilustraciones: generadas con IA para este proyecto (ver `docs/ARTE.md`).
- Tipografías: Anton y Archivo, bajo SIL Open Font License 1.1 (Google Fonts).
- Hecho con cariño, café y vergüenza ajena.
