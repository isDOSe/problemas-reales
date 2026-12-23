/* Ficha de producto: /producto/?id=slug */
(() => {
  "use strict";
  const T = window.Tienda;
  if (!T) return;

  const contenedor = document.querySelector("[data-ficha]");
  const noEncontrado = document.querySelector("[data-no-encontrado]");
  const relacionados = document.querySelector("[data-relacionados]");
  const seccionRelacionados = document.querySelector("[data-seccion-relacionados]");
  if (!contenedor) return;

  const parametros = new URLSearchParams(window.location.search);
  const id = parametros.get("id");
  const p = id ? T.producto(id) : null;

  function mostrarNoEncontrado() {
    if (contenedor) contenedor.hidden = true;
    if (noEncontrado) noEncontrado.hidden = false;
    if (seccionRelacionados) seccionRelacionados.hidden = true;
    document.title = "Problema no encontrado — Problemas Reales";
  }

  if (!p) {
    mostrarNoEncontrado();
    return;
  }

  const agotado = T.esAgotado(p);
  const pct = T.descuentoPorcentaje(p);
  const enlaceCategoria = "/?categoria=" + encodeURIComponent(p.categoria) + "#catalogo";
  const nivel = Math.min(Math.max(parseInt(p.nivel, 10) || 3, 1), 5);

  document.title = `${p.nombre} — Problemas Reales`;
  const metaDescripcion = document.querySelector('meta[name="description"]');
  if (metaDescripcion) metaDescripcion.setAttribute("content", `${p.gancho} ${p.descripcion}`);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", `${window.location.origin}/producto/?id=${encodeURIComponent(p.id)}`);

  const botonesDeshabilitados = agotado ? "disabled" : "";
  const stockTexto = agotado
    ? "Agotado por ahora. Vuelve mañana; la vida siempre repone stock."
    : Number(p.stock) <= 3
      ? `Últimas ${p.stock} unidades de esta preocupación.`
      : `Quedan ${p.stock} unidades de esta preocupación.`;

  contenedor.innerHTML = `
    <nav class="breadcrumb" aria-label="Ruta de navegación">
      <ol>
        <li><a href="/">Inicio</a></li>
        <li><a href="${enlaceCategoria}">${T.escaparHtml(p.categoria)}</a></li>
        <li aria-current="page">${T.escaparHtml(p.nombre)}</li>
      </ol>
    </nav>

    <article class="product-detail">
      <div class="detail-media">
        <div class="detail-stage">
          <img src="/${T.escaparHtml(p.imagen)}" alt="${T.escaparHtml(p.alt || p.nombre)}" width="900" height="900" fetchpriority="high" decoding="async">
          ${pct ? `<span class="badge badge-discount">−${pct}%</span>` : ""}
          ${p.etiqueta ? `<span class="badge badge-flag">${T.escaparHtml(p.etiqueta)}</span>` : ""}
        </div>
        <p class="detail-media-note">Imagen ilustrativa. Tu problema real puede variar ligeramente en intensidad.</p>
        <ul class="detail-perks" role="list">
          <li>${T.iconos.ticket}<span>Certificado de propiedad incluido</span></li>
          <li>${T.iconos.bolsa}<span>Entrega digital inmediata</span></li>
          <li>${T.iconos.flecha}<span>Pago en línea</span></li>
        </ul>
      </div>

      <div class="detail-info">
        <p class="detail-meta">
          <a href="${enlaceCategoria}">${T.escaparHtml(p.categoria)}</a>
          <span>Ref. ${T.escaparHtml(p.sku || p.id)}</span>
        </p>
        <h1 class="detail-title">${T.escaparHtml(p.nombre)}</h1>
        <p class="detail-hook">${T.escaparHtml(p.gancho)}</p>
        <p class="detail-desc">${T.escaparHtml(p.descripcion)}</p>

        <div class="detail-box">
          <h2>Esto es lo que te llevas</h2>
          <ul class="check-list" role="list">
            ${(p.incluye || []).map((item) => `<li>${T.escaparHtml(item)}</li>`).join("")}
          </ul>
        </div>

        <div class="detail-buy">
          <div class="detail-price">
            <span class="price-now">${T.dinero(p.precio)}</span>
            ${p.precioAntes && p.precioAntes > p.precio ? `<s class="price-before">${T.dinero(p.precioAntes)}</s>` : ""}
            ${pct ? `<span class="price-tag">Ahorras ${T.dinero((p.precioAntes || p.precio) - p.precio)} (${pct}%)</span>` : ""}
          </div>
          <p class="detail-stock ${agotado ? "is-sold" : ""}">${T.escaparHtml(stockTexto)}</p>

          <div class="buy-row">
            <div class="qty" role="group" aria-label="Cantidad">
              <button class="qty-btn" type="button" data-qty="-1" aria-label="Quitar una unidad" ${agotado ? "disabled" : ""}>−</button>
              <input class="qty-input" id="cantidad" data-qty-input type="text" inputmode="numeric" pattern="[0-9]*" value="1" aria-label="Cantidad de ${T.escaparHtml(p.nombre)}" ${agotado ? "disabled" : ""}>
              <button class="qty-btn" type="button" data-qty="1" aria-label="Agregar una unidad" ${agotado ? "disabled" : ""}>+</button>
            </div>
            <button class="btn btn-primary btn-grow" type="button" data-add="${T.escaparHtml(p.id)}" data-qty-input="#cantidad" ${botonesDeshabilitados}>${agotado ? "Agotado" : "Agregar al carrito"}</button>
          </div>
          <button class="btn btn-secondary btn-block" type="button" data-buy-now="${T.escaparHtml(p.id)}" data-qty-input="#cantidad" ${botonesDeshabilitados}>Comprar ahora y ser feliz</button>
          <p class="buy-note">Recibirás tu certificado de propiedad al instante. Entrega digital inmediata.</p>
        </div>

        <dl class="detail-specs">
          <div><dt>Nivel de preocupación</dt><dd><span class="level-dots" aria-hidden="true">${[1, 2, 3, 4, 5].map((n) => `<i class="${n <= nivel ? "on" : ""}"></i>`).join("")}</span><span>${nivel} de 5</span></dd></div>
          <div><dt>Duración estimada</dt><dd>Hasta que te distraigas</dd></div>
          <div><dt>Formato</dt><dd>Digital, vitalicio e inevitable</dd></div>
          <div><dt>Devoluciones</dt><dd>No. Pero puedes quejarte</dd></div>
        </dl>
      </div>
    </article>`;

  const inputCantidad = contenedor.querySelector("[data-qty-input]");
  if (inputCantidad) {
    const limitar = (valor) => Math.min(Math.max(parseInt(valor, 10) || 1, 1), Number(p.stock) || 1);
    inputCantidad.addEventListener("input", () => {
      inputCantidad.value = inputCantidad.value.replace(/[^\d]/g, "").slice(0, 3);
    });
    inputCantidad.addEventListener("blur", () => {
      inputCantidad.value = String(limitar(inputCantidad.value));
    });
    contenedor.querySelectorAll("[data-qty]").forEach((boton) => {
      boton.addEventListener("click", () => {
        inputCantidad.value = String(limitar((parseInt(inputCantidad.value, 10) || 1) + parseInt(boton.dataset.qty, 10)));
      });
    });
  }

  const tarjetas = [];
  if (relacionados) {
    const mismaCategoria = T.productos.filter((otro) => otro.id !== p.id && otro.categoria === p.categoria);
    const otros = T.productos.filter((otro) => otro.id !== p.id && otro.categoria !== p.categoria);
    const mezcla = [...mismaCategoria, ...otros].slice(0, 3);
    relacionados.innerHTML = mezcla.map((otro) => T.tarjetaProducto(otro)).join("");
    tarjetas.push(...mezcla);
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.nombre,
    description: p.descripcion,
    sku: p.sku,
    image: [window.location.origin + "/" + p.imagen],
    category: p.categoria,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: Number(p.precio).toFixed(2),
      availability: agotado ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      url: window.location.href
    }
  };
  const scriptDatos = document.createElement("script");
  scriptDatos.type = "application/ld+json";
  scriptDatos.textContent = JSON.stringify(structuredData);
  document.head.append(scriptDatos);
})();
