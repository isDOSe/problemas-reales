/*
 * PROBLEMAS REALES — núcleo de la tienda
 * Carrito persistente, cajón de carrito, toasts y utilidades.
 * Sin dependencias. Se carga con "defer" en todas las páginas.
 */
(() => {
  "use strict";

  const CONFIG = window.PROBLEMAS_REALES_TIENDA || { cupones: {}, moneda: "USD", locale: "en-US" };
  const PRODUCTOS = Array.isArray(window.PROBLEMAS_REALES_PRODUCTOS)
    ? window.PROBLEMAS_REALES_PRODUCTOS
    : [];
  const POR_ID = new Map(PRODUCTOS.map((p) => [p.id, p]));
  const CLAVES = {
    carrito: "pr_carrito_v1",
    ultimaOrden: "pr_ultima_orden",
    ordenes: "pr_ordenes_v1"
  };
  const TEMA_UNICO = "brutal";
  const COLOR_TEMA = "#FFF8E7";
  const formatoDinero = new Intl.NumberFormat(CONFIG.locale || "en-US", {
    style: "currency",
    currency: CONFIG.moneda || "USD"
  });
  const formatoFecha = new Intl.DateTimeFormat("es-419", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });

  const ICONOS = {
    bolsa: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 8h12l1 12H5L6 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    cerrar: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    flecha: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    basura: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 7h16M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 7h18v4a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4V7Z"/><path d="M9 7v2M9 15v2M15 7v2M15 15v2"/></svg>'
  };

  /* ------------------------------------------------------------------ *
   * Utilidades
   * ------------------------------------------------------------------ */

  function escaparHtml(valor) {
    return String(valor ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function dinero(valor) {
    return formatoDinero.format(Number(valor) || 0);
  }

  function normalizarTexto(texto) {
    return String(texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function redondear(valor) {
    return Math.round((Number(valor) + Number.EPSILON) * 100) / 100;
  }

  function descuentoPorcentaje(producto) {
    if (!producto || !producto.precioAntes || producto.precioAntes <= producto.precio) return 0;
    return Math.round((1 - producto.precio / producto.precioAntes) * 100);
  }

  function fechaBonita(iso) {
    const fecha = new Date(iso);
    return Number.isNaN(fecha.getTime()) ? "" : formatoFecha.format(fecha);
  }

  function leerJSON(clave, alternativa) {
    try {
      const crudo = localStorage.getItem(clave);
      return crudo ? JSON.parse(crudo) : alternativa;
    } catch (error) {
      return alternativa;
    }
  }

  function guardarJSON(clave, valor) {
    try {
      localStorage.setItem(clave, JSON.stringify(valor));
      return true;
    } catch (error) {
      return false;
    }
  }

  function producto(id) {
    return POR_ID.get(id) || null;
  }

  function esAgotado(p) {
    return !p || Number(p.stock) <= 0;
  }

  function urlProducto(id) {
    return "/producto/?id=" + encodeURIComponent(id);
  }

  function tarjetaProducto(p, opciones = {}) {
    const agotado = esAgotado(p);
    const pct = descuentoPorcentaje(p);
    const lazy = opciones.lazy !== false;
    return `
      <article class="product-card" data-categoria="${escaparHtml(p.categoria)}" data-id="${escaparHtml(p.id)}">
        <div class="card-bar" aria-hidden="true">
          <span class="card-dots"><i></i><i></i><i></i></span>
          <span class="card-file">${escaparHtml(String(p.sku || p.id).toLowerCase())}.exe</span>
          <span class="card-min">− □ ×</span>
        </div>
        <a class="product-media" href="${urlProducto(p.id)}" aria-label="Ver ${escaparHtml(p.nombre)}">
          <img src="/${escaparHtml(p.imagen)}" alt="${escaparHtml(p.alt || p.nombre)}" width="900" height="900" loading="${lazy ? "lazy" : "eager"}" decoding="async">
          ${pct ? `<span class="badge badge-discount">−${pct}%</span>` : ""}
          ${p.etiqueta ? `<span class="badge badge-flag">${escaparHtml(p.etiqueta)}</span>` : ""}
          ${agotado ? '<span class="badge badge-sold">Agotado</span>' : ""}
        </a>
        <div class="product-body">
          <p class="product-meta">
            <span class="product-cat">${escaparHtml(p.categoria)}</span>
            <span class="product-sku">${escaparHtml(p.sku || "")}</span>
          </p>
          <h3 class="product-title"><a href="${urlProducto(p.id)}">${escaparHtml(p.nombre)}</a></h3>
          <p class="product-hook">${escaparHtml(p.gancho || "")}</p>
          <div class="product-foot">
            <p class="price">
              <span class="price-now">${dinero(p.precio)}</span>
              ${p.precioAntes && p.precioAntes > p.precio ? `<s class="price-before">${dinero(p.precioAntes)}</s>` : ""}
            </p>
            <button class="btn btn-add" type="button" data-add="${escaparHtml(p.id)}" aria-label="${agotado ? escapateAria(p.nombre) : "Agregar " + escapateAria(p.nombre) + " al carrito"}" ${agotado ? "disabled" : ""}>${agotado ? "Agotado" : "Agregar"}</button>
          </div>
        </div>
      </article>`;
  }

  function escapateAria(texto) {
    return escaparHtml(texto).replaceAll("&quot;", "'");
  }

  /* ------------------------------------------------------------------ *
   * Carrito
   * ------------------------------------------------------------------ */

  function leerCarrito() {
    const crudo = leerJSON(CLAVES.carrito, []);
    if (!Array.isArray(crudo)) return [];
    const limpio = [];
    for (const fila of crudo) {
      const id = typeof fila === "string" ? fila : fila && fila.id;
      const p = producto(id);
      if (!p || esAgotado(p)) continue;
      const cantidad = Math.min(Math.max(parseInt(fila && fila.cantidad, 10) || 1, 1), p.stock);
      const existente = limpio.find((x) => x.id === id);
      if (existente) existente.cantidad = Math.min(existente.cantidad + cantidad, p.stock);
      else limpio.push({ id, cantidad });
    }
    return limpio;
  }

  function guardarCarrito(carrito) {
    guardarJSON(CLAVES.carrito, carrito);
    emitirCambio();
  }

  function emitirCambio() {
    actualizarContador();
    pintarCarrito();
    document.dispatchEvent(new CustomEvent("tienda:carrito"));
  }

  function detalleCarrito() {
    const filas = [];
    let subtotal = 0;
    let ahorro = 0;
    for (const fila of leerCarrito()) {
      const p = producto(fila.id);
      if (!p) continue;
      const cantidad = Math.min(Math.max(fila.cantidad, 1), p.stock);
      const totalLinea = redondear(p.precio * cantidad);
      const antesLinea = redondear((p.precioAntes || p.precio) * cantidad);
      subtotal += totalLinea;
      ahorro += Math.max(antesLinea - totalLinea, 0);
      filas.push({ producto: p, cantidad, totalLinea, antesLinea });
    }
    subtotal = redondear(subtotal);
    ahorro = redondear(ahorro);
    return { filas, subtotal, ahorro, unidades: filas.reduce((n, f) => n + f.cantidad, 0) };
  }

  function cantidadEnCarrito(id) {
    const fila = leerCarrito().find((x) => x.id === id);
    return fila ? fila.cantidad : 0;
  }

  function agregarAlCarrito(id, cantidad = 1, opciones = {}) {
    const p = producto(id);
    if (!p || esAgotado(p)) return { ok: false, motivo: "agotado" };
    const carrito = leerCarrito();
    const fila = carrito.find((x) => x.id === id);
    const pedida = Math.max(parseInt(cantidad, 10) || 1, 1);
    const actual = fila ? fila.cantidad : 0;
    const nueva = Math.min(actual + pedida, p.stock);
    const completa = nueva < actual + pedida;
    if (fila) fila.cantidad = nueva;
    else carrito.push({ id, cantidad: nueva });
    guardarCarrito(carrito);
    if (!opciones.silencioso) {
      if (completa) {
        mostrarToast(`Solo quedan ${p.stock} unidad${p.stock === 1 ? "" : "es"} de “${p.nombre}”. Ajustamos tu carrito.`, "cart");
      } else {
        mostrarToast(`Agregado al carrito: ${p.nombre}`, "cart");
      }
    }
    return { ok: true, cantidad: nueva, completa };
  }

  function cambiarCantidad(id, delta) {
    const p = producto(id);
    if (!p) return;
    const carrito = leerCarrito();
    const fila = carrito.find((x) => x.id === id);
    if (!fila) return;
    fila.cantidad = Math.min(Math.max(fila.cantidad + delta, 1), p.stock);
    guardarCarrito(carrito);
  }

  function fijarCantidad(id, cantidad) {
    const p = producto(id);
    if (!p) return;
    const carrito = leerCarrito();
    const fila = carrito.find((x) => x.id === id);
    if (!fila) return;
    fila.cantidad = Math.min(Math.max(parseInt(cantidad, 10) || 1, 1), p.stock);
    guardarCarrito(carrito);
  }

  function quitarDelCarrito(id) {
    const p = producto(id);
    const carrito = leerCarrito().filter((x) => x.id !== id);
    guardarCarrito(carrito);
    if (p) mostrarToast(`Quitamos “${p.nombre}” de tu carrito.`, null);
  }

  function vaciarCarrito() {
    guardarCarrito([]);
  }

  function aplicarCupon(codigo, subtotal) {
    const limpio = String(codigo || "").trim().toUpperCase();
    const cupones = CONFIG.cupones || {};
    const cupon = cupones[limpio];
    if (!cupon) {
      return {
        ok: false,
        codigo: limpio,
        descuento: 0,
        total: redondear(subtotal),
        mensaje: "Ese cupón no existe o ya expiró. Revisa el código e inténtalo de nuevo."
      };
    }
    const descuento = redondear(subtotal * cupon.descuento);
    return {
      ok: true,
      codigo: limpio,
      descuento,
      total: redondear(Math.max(subtotal - descuento, 0)),
      mensaje: cupon.mensaje || "Cupón aplicado."
    };
  }

  /* ------------------------------------------------------------------ *
   * Pedidos locales
   * ------------------------------------------------------------------ */

  function nuevaReferencia() {
    const aleatorio = new Uint32Array(2);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(aleatorio);
    else {
      aleatorio[0] = Math.floor(Math.random() * 1e9);
      aleatorio[1] = Math.floor(Math.random() * 1e9);
    }
    const letras = "ABCDEFGHJKLMNPQRSTUVWXYZ";
    const parteA = aleatorio[0].toString(36).slice(-4).toUpperCase().padStart(4, "0");
    const parteB = String(aleatorio[1] % 10000).padStart(4, "0");
    const letra = letras[aleatorio[1] % letras.length];
    return `PR-${parteA}-${parteB}${letra}`;
  }

  function guardarOrden(orden) {
    guardarJSON(CLAVES.ultimaOrden, orden);
    const ordenes = leerJSON(CLAVES.ordenes, []);
    const lista = Array.isArray(ordenes) ? ordenes : [];
    lista.unshift(orden);
    guardarJSON(CLAVES.ordenes, lista.slice(0, 10));
  }

  function leerOrden(referencia) {
    if (!referencia) return null;
    const ultima = leerJSON(CLAVES.ultimaOrden, null);
    if (ultima && ultima.referencia === referencia) return ultima;
    const ordenes = leerJSON(CLAVES.ordenes, []);
    if (Array.isArray(ordenes)) {
      const encontrada = ordenes.find((o) => o && o.referencia === referencia);
      if (encontrada) return encontrada;
    }
    return null;
  }

  /* ------------------------------------------------------------------ *
   * Tema visual único (Brutalista)
   * ------------------------------------------------------------------ */

  function temaActual() {
    return TEMA_UNICO;
  }

  function aplicarTema() {
    document.documentElement.dataset.tema = TEMA_UNICO;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", COLOR_TEMA);
    try {
      /* Limpia la preferencia antigua del selector de estilos, ya retirado. */
      localStorage.removeItem("pr_tema");
    } catch (error) {
      /* almacenamiento no disponible */
    }
  }

  /* ------------------------------------------------------------------ *
   * Toasts
   * ------------------------------------------------------------------ */

  let temporizadorToast = null;

  function contenedorToast() {
    let region = document.querySelector("[data-toasts]");
    if (!region) {
      region = document.createElement("div");
      region.className = "toast-region";
      region.dataset.toasts = "";
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-atomic", "true");
      document.body.append(region);
    }
    return region;
  }

  function mostrarToast(mensaje, accion = null) {
    const region = contenedorToast();
    region.innerHTML = "";
    const toast = document.createElement("div");
    toast.className = "toast";
    const texto = document.createElement("p");
    texto.className = "toast-text";
    texto.textContent = mensaje;
    toast.append(texto);
    if (accion === "cart") {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "toast-action";
      boton.dataset.openCart = "";
      boton.textContent = "Ver carrito";
      toast.append(boton);
    }
    const cerrar = document.createElement("button");
    cerrar.type = "button";
    cerrar.className = "toast-close";
    cerrar.setAttribute("aria-label", "Cerrar aviso");
    cerrar.innerHTML = ICONOS.cerrar;
    cerrar.addEventListener("click", () => {
      region.innerHTML = "";
    });
    toast.append(cerrar);
    region.append(toast);
    window.clearTimeout(temporizadorToast);
    temporizadorToast = window.setTimeout(() => {
      if (toast.isConnected) toast.remove();
    }, 4200);
  }

  /* ------------------------------------------------------------------ *
   * Cajón de carrito (se inyecta una vez por página)
   * ------------------------------------------------------------------ */

  let dialogoCarrito = null;

  function permitirCierreExterno(dialogo) {
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const fuera = (evento) => {
        const r = dialogo.getBoundingClientRect();
        return (
          evento.clientX < r.left ||
          evento.clientX > r.right ||
          evento.clientY < r.top ||
          evento.clientY > r.bottom
        );
      };
      let presionFuera = false;
      dialogo.addEventListener("pointerdown", (evento) => {
        presionFuera = fuera(evento);
      });
      dialogo.addEventListener("pointerup", (evento) => {
        if (presionFuera && fuera(evento)) {
          dialogo.close();
          presionFuera = false;
        }
      });
    }
  }

  function crearDialogoCarrito() {
    if (dialogoCarrito) return dialogoCarrito;
    const dialogo = document.createElement("dialog");
    dialogo.id = "carrito";
    dialogo.className = "cart-drawer";
    dialogo.setAttribute("closedby", "any");
    dialogo.setAttribute("aria-labelledby", "carrito-titulo");
    dialogo.innerHTML = `
      <div class="cart-panel">
        <header class="cart-head">
          <div>
            <p class="cart-overline">Tu bolsa de preocupaciones</p>
            <h2 id="carrito-titulo">Carrito</h2>
          </div>
          <button class="icon-btn cart-close" type="button" data-close-cart aria-label="Cerrar carrito">
            ${ICONOS.cerrar}
          </button>
        </header>
        <div class="cart-body" data-cart-body></div>
        <div class="cart-footer" data-cart-footer></div>
      </div>`;
    document.body.append(dialogo);
    permitirCierreExterno(dialogo);
    dialogo.addEventListener("click", (evento) => {
      if (evento.target.closest("[data-close-cart]")) {
        dialogo.close();
      }
    });
    dialogoCarrito = dialogo;
    return dialogo;
  }

  function abrirCarrito() {
    const dialogo = crearDialogoCarrito();
    pintarCarrito();
    if (!dialogo.open) dialogo.showModal();
    const cerrar = dialogo.querySelector(".cart-close");
    if (cerrar) cerrar.focus({ preventScroll: true });
  }

  function actualizarContador() {
    const { unidades } = detalleCarrito();
    document.querySelectorAll("[data-cart-count]").forEach((nodo) => {
      nodo.textContent = String(unidades);
      nodo.classList.toggle("is-empty", unidades === 0);
    });
    document.querySelectorAll("[data-open-cart]").forEach((boton) => {
      if (boton.classList.contains("cart-button")) {
        boton.setAttribute(
          "aria-label",
          `Abrir carrito, ${unidades} problema${unidades === 1 ? "" : "s"} adentro`
        );
      }
    });
  }

  function pintarCarrito() {
    if (!dialogoCarrito) return;
    const cuerpo = dialogoCarrito.querySelector("[data-cart-body]");
    const pie = dialogoCarrito.querySelector("[data-cart-footer]");
    if (!cuerpo || !pie) return;
    const { filas, subtotal, ahorro, unidades } = detalleCarrito();

    if (!filas.length) {
      cuerpo.innerHTML = `
        <div class="cart-empty">
          <span class="cart-empty-icon">${ICONOS.bolsa}</span>
          <h3>Tu carrito está vacío</h3>
          <p>Técnicamente, libre de problemas. Eso también es un problema.</p>
          <a class="btn btn-primary" href="/#catalogo" data-close-cart>Ver problemas en oferta</a>
        </div>`;
      pie.innerHTML = "";
      return;
    }

    cuerpo.innerHTML = `
      <p class="cart-count-line">${unidades} problema${unidades === 1 ? "" : "s"} listo${unidades === 1 ? "" : "s"} para ser tuyo${unidades === 1 ? "" : "s"}.</p>
      <ul class="cart-list" role="list">
        ${filas
          .map(({ producto: p, cantidad, totalLinea, antesLinea }) => {
            const agotado = cantidad >= p.stock;
            return `
            <li class="cart-item" data-id="${escaparHtml(p.id)}">
              <a class="cart-thumb" href="${urlProducto(p.id)}" tabindex="-1" aria-hidden="true">
                <img src="/${escaparHtml(p.imagen)}" alt="" width="160" height="160" loading="lazy">
              </a>
              <div class="cart-item-info">
                <a class="cart-item-title" href="${urlProducto(p.id)}">${escaparHtml(p.nombre)}</a>
                <p class="cart-item-unit">${dinero(p.precio)} c/u ${p.precioAntes ? `<s>${dinero(p.precioAntes)}</s>` : ""}</p>
                <div class="cart-item-controls">
                  <div class="qty qty--small" role="group" aria-label="Cantidad de ${escaparHtml(p.nombre)}">
                    <button class="qty-btn" type="button" data-cart-dec="${escaparHtml(p.id)}" aria-label="Quitar una unidad de ${escaparHtml(p.nombre)}" ${cantidad <= 1 ? "disabled" : ""}>−</button>
                    <span class="qty-value" aria-live="polite">${cantidad}</span>
                    <button class="qty-btn" type="button" data-cart-inc="${escaparHtml(p.id)}" aria-label="Agregar una unidad de ${escaparHtml(p.nombre)}" ${agotado ? "disabled" : ""}>+</button>
                  </div>
                  <button class="link-btn" type="button" data-cart-remove="${escaparHtml(p.id)}" aria-label="Quitar ${escaparHtml(p.nombre)} del carrito">Quitar</button>
                </div>
              </div>
              <div class="cart-item-price">
                <strong>${dinero(totalLinea)}</strong>
                ${antesLinea > totalLinea ? `<s>${dinero(antesLinea)}</s>` : ""}
              </div>
            </li>`;
          })
          .join("")}
      </ul>`;

    pie.innerHTML = `
      <dl class="cart-totals">
        <div><dt>Subtotal</dt><dd>${dinero(subtotal)}</dd></div>
        ${ahorro > 0 ? `<div class="is-saving"><dt>Ahorras</dt><dd>−${dinero(ahorro)}</dd></div>` : ""}
        <div class="cart-total-row"><dt>Total</dt><dd>${dinero(subtotal)}</dd></div>
      </dl>
      <p class="cart-note">Entrega digital inmediata. Tu certificado de propiedad se genera al confirmar el pago.</p>
      <a class="btn btn-primary btn-block" href="/checkout/">Ir a pagar ${ICONOS.flecha}</a>
      <button class="btn btn-text btn-block" type="button" data-close-cart>Seguir mirando problemas</button>`;
  }

  /* ------------------------------------------------------------------ *
   * Delegación global de eventos
   * ------------------------------------------------------------------ */

  function initDelegacion() {
    document.addEventListener("click", (evento) => {
      const objetivo = evento.target instanceof Element ? evento.target : null;
      if (!objetivo) return;

      const abrir = objetivo.closest("[data-open-cart]");
      if (abrir) {
        evento.preventDefault();
        abrirCarrito();
        return;
      }

      const cerrar = objetivo.closest("[data-close-cart]");
      if (cerrar && dialogoCarrito && dialogoCarrito.open) {
        dialogoCarrito.close();
        if (cerrar.tagName === "BUTTON") evento.preventDefault();
        return;
      }

      const agregar = objetivo.closest("[data-add]");
      if (agregar) {
        evento.preventDefault();
        if (agregar.disabled) return;
        let cantidad = 1;
        if (agregar.dataset.qtyInput) {
          const campo = document.querySelector(agregar.dataset.qtyInput);
          cantidad = campo ? parseInt(campo.value, 10) || 1 : 1;
        }
        agregarAlCarrito(agregar.dataset.add, cantidad);
        return;
      }

      const comprar = objetivo.closest("[data-buy-now]");
      if (comprar) {
        evento.preventDefault();
        if (comprar.disabled) return;
        let cantidad = 1;
        if (comprar.dataset.qtyInput) {
          const campo = document.querySelector(comprar.dataset.qtyInput);
          cantidad = campo ? parseInt(campo.value, 10) || 1 : 1;
        }
        const resultado = agregarAlCarrito(comprar.dataset.buyNow, cantidad, { silencioso: true });
        if (resultado.ok) window.location.assign("/checkout/");
        return;
      }

      const sorpresa = objetivo.closest("[data-sorpresa]");
      if (sorpresa) {
        evento.preventDefault();
        const disponibles = PRODUCTOS.filter((p) => !esAgotado(p));
        if (!disponibles.length) return;
        const eleccion = disponibles[Math.floor(Math.random() * disponibles.length)];
        window.location.assign(urlProducto(eleccion.id));
        return;
      }

      const bajar = objetivo.closest("[data-cart-dec]");
      if (bajar) {
        cambiarCantidad(bajar.dataset.cartDec, -1);
        return;
      }
      const subir = objetivo.closest("[data-cart-inc]");
      if (subir) {
        cambiarCantidad(subir.dataset.cartInc, 1);
        return;
      }
      const quitar = objetivo.closest("[data-cart-remove]");
      if (quitar) {
        quitarDelCarrito(quitar.dataset.cartRemove);
      }
    });

    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape") {
        const menu = document.getElementById("menu-movil");
        const boton = document.querySelector("[data-menu-toggle]");
        if (menu && !menu.hidden) {
          menu.hidden = true;
          if (boton) {
            boton.setAttribute("aria-expanded", "false");
            boton.setAttribute("aria-label", "Abrir menú");
            boton.focus();
          }
        }
      }
    });
  }

  function initMenuMovil() {
    const boton = document.querySelector("[data-menu-toggle]");
    const menu = document.getElementById("menu-movil");
    if (!boton || !menu) return;
    const fijarMenu = (abierto) => {
      menu.hidden = !abierto;
      boton.setAttribute("aria-expanded", String(abierto));
      boton.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
    };
    boton.addEventListener("click", () => {
      const abierto = boton.getAttribute("aria-expanded") === "true";
      fijarMenu(!abierto);
    });
    menu.querySelectorAll("a").forEach((enlace) => {
      enlace.addEventListener("click", () => fijarMenu(false));
    });
    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 920px)").matches && !menu.hidden) {
        fijarMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------ *
   * API pública y arranque
   * ------------------------------------------------------------------ */

  window.Tienda = {
    config: CONFIG,
    productos: PRODUCTOS,
    producto,
    dinero,
    redondear,
    normalizarTexto,
    descuentoPorcentaje,
    fechaBonita,
    escaparHtml,
    esAgotado,
    urlProducto,
    tarjetaProducto,
    leerCarrito,
    detalleCarrito,
    cantidadEnCarrito,
    agregarAlCarrito,
    cambiarCantidad,
    fijarCantidad,
    quitarDelCarrito,
    vaciarCarrito,
    aplicarCupon,
    nuevaReferencia,
    guardarOrden,
    leerOrden,
    mostrarToast,
    abrirCarrito,
    cerrarCarrito: () => dialogoCarrito && dialogoCarrito.close(),
    aplicarTema,
    temaActual,
    iconos: ICONOS
  };

  function iniciar() {
    crearDialogoCarrito();
    initDelegacion();
    initMenuMovil();
    aplicarTema();
    actualizarContador();
    pintarCarrito();
    window.addEventListener("storage", (evento) => {
      if (evento.key === CLAVES.carrito) emitirCambio();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar, { once: true });
  } else {
    iniciar();
  }
})();
