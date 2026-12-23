/* Página FELICIDADES: certificado de propiedad del problema comprado (pedido local). */
(() => {
  "use strict";
  const T = window.Tienda;
  if (!T) return;

  const bloque = document.querySelector("[data-felicitaciones]");
  const fallback = document.querySelector("[data-felicitaciones-vacio]");
  const parametros = new URLSearchParams(window.location.search);
  const referencia = parametros.get("orden");
  const orden = referencia ? T.leerOrden(referencia) : null;

  const METODOS = {
    tarjeta: "Tarjeta de crédito o débito",
    transferencia: "Transferencia bancaria",
    fe: "Pago a plazos"
  };

  function esTexto(valor) {
    return typeof valor === "string" && valor.trim().length > 0;
  }

  function mostrarFallback() {
    if (bloque) bloque.hidden = true;
    if (fallback) fallback.hidden = false;
    document.title = "Felicidades igual — Problemas Reales";
  }

  if (!orden || !orden.cliente || !Array.isArray(orden.items) || !orden.items.length) {
    mostrarFallback();
    return;
  }

  const items = orden.items
    .filter((item) => item && esTexto(item.nombre))
    .map((item) => ({
      nombre: item.nombre.trim().slice(0, 120),
      cantidad: Math.min(Math.max(parseInt(item.cantidad, 10) || 1, 1), 99),
      categoria: esTexto(item.categoria) ? item.categoria.trim().slice(0, 40) : "Problema real"
    }));

  if (!items.length) {
    mostrarFallback();
    return;
  }

  const nombre = esTexto(orden.cliente.nombre) ? orden.cliente.nombre.trim().slice(0, 80) : "Cliente";
  const nombreCorto = nombre.split(/\s+/)[0] || nombre;
  const referenciaSegura = esTexto(orden.referencia) ? orden.referencia.trim().slice(0, 40) : "PR-SIN-REF";
  const fecha = T.fechaBonita(orden.fecha) || "Hoy, en algún momento";
  const total = T.dinero(Number(orden.total) || 0);
  const metodo = METODOS[orden.metodoPago] || "Pago en línea";
  const unidades = items.reduce((suma, item) => suma + item.cantidad, 0);
  const registro = "RNV-" + referenciaSegura.replace(/[^A-Z0-9]/gi, "").slice(2, 12).toUpperCase();

  const asignar = (selector, texto) => {
    const nodo = document.querySelector(selector);
    if (nodo) nodo.textContent = texto;
  };

  asignar("[data-nombre]", nombre);
  asignar("[data-nombre-corto]", nombreCorto);
  asignar(
    "[data-propiedad]",
    items.length === 1
      ? "Ahora eres dueño de tu nuevo problema."
      : `Ahora eres dueño de tus ${items.length} nuevos problemas.`
  );
  asignar("[data-cert-nombre]", nombre);
  asignar("[data-cert-ref]", referenciaSegura);
  asignar("[data-cert-fecha]", fecha);
  asignar("[data-cert-metodo]", metodo);
  asignar("[data-cert-total]", total);
  asignar("[data-cert-registro]", registro);
  asignar("[data-cert-unidades]", `${unidades} problema${unidades === 1 ? "" : "s"} en total`);
  if (esTexto(orden.cupon)) {
    asignar("[data-cert-cupon]", `Cupón ${orden.cupon.trim().slice(0, 20)} aplicado.`);
    const nodoCupon = document.querySelector("[data-cert-cupon]");
    if (nodoCupon) nodoCupon.hidden = false;
  }

  const lista = document.querySelector("[data-lista-problemas]");
  if (lista) {
    lista.innerHTML = items
      .map(
        (item) => `
        <li class="owned-item">
          <span class="owned-mark" aria-hidden="true">${T.iconos.ticket}</span>
          <span class="owned-text">
            <strong>${T.escaparHtml(item.nombre)}</strong>
            <small>${T.escaparHtml(item.categoria)} · Propiedad vitalicia e intransferible (aunque quieras regalarlo)</small>
          </span>
          <span class="owned-qty">×${item.cantidad}</span>
        </li>`
      )
      .join("");
  }

  const certLista = document.querySelector("[data-cert-problemas]");
  if (certLista) {
    certLista.innerHTML = items
      .map((item) => `<li>${T.escaparHtml(item.nombre)} <span>×${item.cantidad}</span></li>`)
      .join("");
  }

  const nombres = items.map((item) => `«${item.nombre}»`).join(", ");
  const textoCompartir = `Me compré un problema real en Problemas Reales: ${nombres}. Ahora soy dueño oficial de mi preocupación y puedo preocuparme por cosas que sí valgan la pena. https://problemasrealesstore.isdose.com/`;

  const botonCompartir = document.querySelector("[data-compartir]");
  if (botonCompartir) {
    botonCompartir.addEventListener("click", async () => {
      try {
        if (navigator.share) {
          await navigator.share({ title: "Problemas Reales", text: textoCompartir });
          return;
        }
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(textoCompartir);
          T.mostrarToast("Texto copiado. Ahora presúmelo como se debe.", null);
          return;
        }
        const area = document.createElement("textarea");
        area.value = textoCompartir;
        area.setAttribute("readonly", "");
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.append(area);
        area.select();
        const copiado = document.execCommand("copy");
        area.remove();
        T.mostrarToast(copiado ? "Texto copiado. Ahora presúmelo como se debe." : "No se pudo copiar. Captura la pantalla, que también vale.", null);
      } catch (error) {
        if (error && error.name === "AbortError") return;
        T.mostrarToast("No se pudo compartir automáticamente. Captura la pantalla y presume igual.", null);
      }
    });
  }

  const botonImprimir = document.querySelector("[data-imprimir]");
  if (botonImprimir) {
    botonImprimir.addEventListener("click", () => window.print());
  }

  document.title = "¡Felicidades! Ya eres dueño de tu problema — Problemas Reales";
  if (bloque) bloque.hidden = false;
  if (fallback) fallback.hidden = true;

  /* Confeti: un solo momento orquestado, nunca con movimiento reducido. */
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducirMovimiento) {
    const colores = ["#F04A24", "#F6D44B", "#2F5BFF", "#111111", "#F4EFE3", "#39D5C8", "#FF8FB8"];
    const capa = document.createElement("div");
    capa.className = "confetti";
    capa.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 46; i += 1) {
      const papelito = document.createElement("i");
      papelito.style.setProperty("--x", `${Math.random() * 100}%`);
      papelito.style.setProperty("--dx", `${(Math.random() - 0.5) * 220}px`);
      papelito.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
      papelito.style.setProperty("--delay", `${Math.random() * 0.6}s`);
      papelito.style.setProperty("--dur", `${2.6 + Math.random() * 1.8}s`);
      papelito.style.setProperty("--size", `${7 + Math.random() * 8}px`);
      papelito.style.setProperty("--color", colores[i % colores.length]);
      capa.append(papelito);
    }
    document.body.append(capa);
    window.setTimeout(() => capa.remove(), 5600);
  }
})();
