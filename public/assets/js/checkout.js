/* Checkout: validación, autocompletado, cupón y generación de la orden local. */
(() => {
  "use strict";
  const T = window.Tienda;
  if (!T) return;

  const form = document.querySelector("[data-form-pago]");
  if (!form) return;

  const grid = document.querySelector("[data-checkout-grid]");
  const vacio = document.querySelector("[data-checkout-vacio]");
  const resumen = document.querySelector("[data-resumen]");
  const resumenPie = document.querySelector("[data-resumen-pie]");
  const bloqueTarjeta = document.querySelector("[data-bloque-tarjeta]");
  const botonRandom = document.querySelector("[data-random]");
  const campania = document.querySelector("[data-anuncio-checkout]");
  const cuponInput = document.getElementById("cupon");
  const cuponBoton = document.querySelector("[data-aplicar-cupon]");
  const cuponFeedback = document.querySelector("[data-cupon-feedback]");

  let cuponAplicado = null;
  let enviando = false;

  /* ---------------------------------------------------------------- *
   * Utilidades de campos
   * ---------------------------------------------------------------- */
  const campos = [...form.querySelectorAll("input, textarea, select")];
  campos.forEach((campo) => {
    if (campo.id && campo.getAttribute("aria-describedby")) {
      campo.dataset.baseDescribedby = campo.getAttribute("aria-describedby");
    }
  });

  function sincronizarAria(campo) {
    if (!campo.matches || !campo.matches("input, textarea, select")) return;
    const conIntento = form.classList.contains("intento-envio");
    const invalido =
      campo.matches(":user-invalid") ||
      (conIntento && campo.willValidate && !campo.disabled && !campo.validity.valid);
    campo.setAttribute("aria-invalid", String(invalido));
    const errorId = campo.dataset.error;
    if (!errorId) return;
    const ids = (campo.dataset.baseDescribedby || "").split(/\s+/).filter(Boolean);
    if (invalido) ids.push(errorId);
    if (ids.length) campo.setAttribute("aria-describedby", ids.join(" "));
    else campo.removeAttribute("aria-describedby");
  }

  function sincronizarTodos() {
    campos.forEach(sincronizarAria);
  }

  document.addEventListener("blur", (evento) => {
    if (evento.target instanceof Element) sincronizarAria(evento.target);
  }, true);
  document.addEventListener("input", (evento) => {
    if (evento.target instanceof Element) sincronizarAria(evento.target);
  }, true);
  document.addEventListener("change", (evento) => {
    if (evento.target instanceof Element) sincronizarAria(evento.target);
  }, true);
  form.addEventListener("invalid", (evento) => {
    if (evento.target instanceof Element) sincronizarAria(evento.target);
  }, true);
  sincronizarTodos();

  /* ---------------------------------------------------------------- *
   * Pago: mostrar u ocultar los datos de la tarjeta
   * ---------------------------------------------------------------- */
  function metodoPago() {
    const elegido = form.querySelector('input[name="pago"]:checked');
    return elegido ? elegido.value : "tarjeta";
  }

  function actualizarMetodoPago() {
    if (!bloqueTarjeta) return;
    const esTarjeta = metodoPago() === "tarjeta";
    bloqueTarjeta.hidden = !esTarjeta;
    bloqueTarjeta.querySelectorAll("input").forEach((campo) => {
      campo.disabled = !esTarjeta;
      sincronizarAria(campo);
    });
  }

  form.querySelectorAll('input[name="pago"]').forEach((radio) => {
    radio.addEventListener("change", actualizarMetodoPago);
  });
  actualizarMetodoPago();

  /* ---------------------------------------------------------------- *
   * Cupón
   * ---------------------------------------------------------------- */
  function aplicarCuponDesdeInput() {
    if (!cuponInput || !cuponFeedback) return;
    const texto = cuponInput.value.trim();
    if (!texto) {
      cuponAplicado = null;
      cuponFeedback.textContent = "Escribe un código de cupón.";
      cuponFeedback.classList.add("is-error");
      pintarResumen();
      return;
    }
    const detalle = T.detalleCarrito();
    const resultado = T.aplicarCupon(texto, detalle.subtotal);
    cuponFeedback.textContent = resultado.ok
      ? `${resultado.codigo}: ${resultado.mensaje}`
      : resultado.mensaje;
    cuponFeedback.classList.toggle("is-error", !resultado.ok);
    cuponFeedback.classList.toggle("is-ok", resultado.ok);
    cuponAplicado = resultado.ok ? resultado.codigo : null;
    pintarResumen();
  }

  if (cuponBoton) cuponBoton.addEventListener("click", aplicarCuponDesdeInput);
  if (cuponInput) {
    cuponInput.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter") {
        evento.preventDefault();
        aplicarCuponDesdeInput();
      }
    });
  }

  /* ---------------------------------------------------------------- *
   * Resumen del pedido
   * ---------------------------------------------------------------- */
  let ultimoTotal = 0;

  function pintarResumen() {
    const detalle = T.detalleCarrito();
    if (!grid || !vacio || !resumen || !resumenPie) return;

    if (!detalle.filas.length) {
      grid.hidden = true;
      vacio.hidden = false;
      return;
    }
    grid.hidden = false;
    vacio.hidden = true;

    const cupon = cuponAplicado ? T.aplicarCupon(cuponAplicado, detalle.subtotal) : null;
    if (cupon && !cupon.ok) cuponAplicado = null;
    const descuento = cupon && cupon.ok ? cupon.descuento : 0;
    const total = T.redondear(Math.max(detalle.subtotal - descuento, 0));
    ultimoTotal = total;

    resumen.innerHTML = `
      <ul class="summary-list" role="list">
        ${detalle.filas
          .map(
            ({ producto: p, cantidad, totalLinea }) => `
            <li class="summary-item">
              <span class="summary-thumb">
                <img src="/${T.escaparHtml(p.imagen)}" alt="" width="72" height="72" loading="lazy">
                <span class="summary-qty" aria-label="${cantidad} unidad${cantidad === 1 ? "" : "es"}">${cantidad}</span>
              </span>
              <span class="summary-name">
                <a href="${T.urlProducto(p.id)}">${T.escaparHtml(p.nombre)}</a>
                <small>${T.dinero(p.precio)} c/u</small>
              </span>
              <strong class="summary-line">${T.dinero(totalLinea)}</strong>
            </li>`
          )
          .join("")}
      </ul>`;

    resumenPie.innerHTML = `
      <dl class="summary-totals">
        <div><dt>Subtotal</dt><dd>${T.dinero(detalle.subtotal)}</dd></div>
        ${detalle.ahorro > 0 ? `<div class="is-saving"><dt>Ahorras</dt><dd>−${T.dinero(detalle.ahorro)}</dd></div>` : ""}
        ${cupon && cupon.ok ? `<div class="is-saving"><dt>Cupón ${T.escaparHtml(cupon.codigo)}</dt><dd>−${T.dinero(descuento)}</dd></div>` : ""}
        <div><dt>Entrega digital</dt><dd>Gratis</dd></div>
        <div class="summary-total"><dt>Total</dt><dd>${T.dinero(total)}</dd></div>
      </dl>

      ${detalle.unidades > 0 ? `<p class="summary-saving">Te ahorras ${T.dinero(T.redondear(detalle.ahorro + descuento))} frente al precio sin rebaja. Casi un fondo de emergencia.</p>` : ""}

      <button class="btn btn-primary btn-block btn-pagar" type="submit" form="form-pago" data-boton-pagar ${enviando ? "disabled" : ""}>
        ${enviando ? "Procesando tu pago…" : `Pagar ${T.dinero(total)}`}
      </button>
      <p class="summary-secure">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
        Al confirmar el pago recibirás tu certificado de propiedad al instante.
      </p>`;
  }

  document.addEventListener("tienda:carrito", pintarResumen);
  pintarResumen();

  /* ---------------------------------------------------------------- *
   * Datos de ejemplo para autocompletar
   * ---------------------------------------------------------------- */
  const NOMBRES = ["Valentina", "Mateo", "Camila", "Sofía", "Diego", "Lucía", "Andrés", "Daniela", "Tomás", "Mariana", "Gabriel", "Isabella", "Nicolás", "Paula", "Sebastián", "Renata"];
  const APELLIDOS = ["Ríos", "Mora", "Salazar", "Paredes", "Cedeño", "Navarro", "Torres", "Vega", "Castillo", "Mendoza", "Aguilar", "Cordero", "Peralta", "Quintero"];
  const DOMINIOS = ["example.com", "ejemplo.com"];
  const CIUDADES = ["Bogotá", "Ciudad de México", "Buenos Aires", "Santiago", "Lima", "Caracas"];
  const CALLES = ["Av. Principal", "Calle 5 de Julio", "Av. Libertador", "Calle del Sol", "Av. Las Américas", "Calle 12"];

  function azar(max) {
    if (window.crypto && window.crypto.getRandomValues) {
      const buffer = new Uint32Array(1);
      window.crypto.getRandomValues(buffer);
      return buffer[0] % max;
    }
    return Math.floor(Math.random() * max);
  }

  function elegir(lista) {
    return lista[azar(lista.length)];
  }

  function normalizarParaCorreo(texto) {
    return T.normalizarTexto(texto).replace(/[^a-z ]/g, "").replace(/\s+/g, ".");
  }

  function rellenarCampo(campo, valor) {
    if (!campo) return;
    campo.value = valor;
    campo.dispatchEvent(new Event("input", { bubbles: true }));
    campo.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function rellenarRandom() {
    const nombre = `${elegir(NOMBRES)} ${elegir(APELLIDOS)}`;
    const usuario = normalizarParaCorreo(nombre) + (10 + azar(90));
    const dominio = elegir(DOMINIOS);
    const codigos = ["+52 55", "+57 30", "+58 412", "+54 9 11", "+56 9"];
    const telefono = `${elegir(codigos)} ${1000 + azar(9000)} ${1000 + azar(9000)}`;
    const direccion = `${elegir(CALLES)} ${100 + azar(899)}, ${elegir(CIUDADES)}`;

    rellenarCampo(form.elements.nombre, nombre);
    rellenarCampo(form.elements.email, `${usuario}@${dominio}`);
    rellenarCampo(form.elements.telefono, telefono);
    rellenarCampo(form.elements.direccion, direccion);

    const radioTarjeta = form.querySelector('input[name="pago"][value="tarjeta"]');
    if (radioTarjeta) {
      radioTarjeta.checked = true;
      radioTarjeta.dispatchEvent(new Event("change", { bubbles: true }));
    }
    actualizarMetodoPago();

    rellenarCampo(form.elements.numero_tarjeta, "4242 4242 4242 4242");
    rellenarCampo(form.elements.vencimiento, "12/29");
    rellenarCampo(form.elements.cvc, "123");

    sincronizarTodos();
    if (campania) {
      campania.textContent = "Datos completados. Revisa que todo esté correcto antes de confirmar tu pedido.";
      campania.classList.add("is-visible");
    }
    const primerCampo = form.elements.nombre;
    if (primerCampo) primerCampo.focus({ preventScroll: false });
  }

  if (botonRandom) botonRandom.addEventListener("click", rellenarRandom);

  /* ---------------------------------------------------------------- *
   * Envío del formulario → orden local → FELICIDADES
   * ---------------------------------------------------------------- */
  form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (enviando) return;

    if (!form.checkValidity()) {
      form.classList.add("intento-envio");
      sincronizarTodos();
      const primero = form.querySelector("input:invalid, textarea:invalid, select:invalid");
      if (primero) {
        primero.focus({ preventScroll: true });
        primero.scrollIntoView({
          block: "center",
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
      }
      return;
    }

    const detalle = T.detalleCarrito();
    if (!detalle.filas.length) {
      pintarResumen();
      return;
    }

    const cupon = cuponAplicado ? T.aplicarCupon(cuponAplicado, detalle.subtotal) : null;
    const descuento = cupon && cupon.ok ? cupon.descuento : 0;
    const total = T.redondear(Math.max(detalle.subtotal - descuento, 0));
    const datos = new FormData(form);
    const limpiar = (valor, max = 120) => String(valor || "").trim().slice(0, max);

    const orden = {
      referencia: T.nuevaReferencia(),
      fecha: new Date().toISOString(),
      cliente: {
        nombre: limpiar(datos.get("nombre"), 80),
        email: limpiar(datos.get("email"), 120),
        telefono: limpiar(datos.get("telefono"), 40),
        direccion: limpiar(datos.get("direccion"), 160)
      },
      metodoPago: limpiar(datos.get("pago"), 20) || "tarjeta",
      cupon: cupon && cupon.ok ? cupon.codigo : null,
      items: detalle.filas.map(({ producto: p, cantidad, totalLinea, antesLinea }) => ({
        id: p.id,
        nombre: p.nombre,
        categoria: p.categoria,
        precio: p.precio,
        precioAntes: p.precioAntes || null,
        cantidad,
        totalLinea,
        antesLinea
      })),
      unidades: detalle.unidades,
      subtotal: detalle.subtotal,
      ahorro: detalle.ahorro,
      descuento,
      total
    };

    enviando = true;
    form.querySelectorAll("button").forEach((boton) => {
      boton.disabled = true;
    });
    if (resumenPie) {
      const boton = resumenPie.querySelector("[data-boton-pagar]");
      if (boton) {
        boton.disabled = true;
        boton.textContent = "Procesando tu pago…";
      }
    }
    if (campania) {
      campania.textContent = "Procesando tu pedido…";
      campania.classList.add("is-visible");
    }

    T.guardarOrden(orden);
    T.vaciarCarrito();
    window.location.assign("/felicidades/?orden=" + encodeURIComponent(orden.referencia));
  });
})();
