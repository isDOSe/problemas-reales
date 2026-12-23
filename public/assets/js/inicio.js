/* Portada: catálogo con búsqueda, filtros por categoría, orden y estado vacío. */
(() => {
  "use strict";
  const T = window.Tienda;
  if (!T) return;
  const grid = document.querySelector("[data-catalogo-grid]");
  if (!grid) return;

  const {
    productos,
    tarjetaProducto,
    escaparHtml,
    normalizarTexto
  } = T;

  const categorias = ["Todos", ...new Set(productos.map((p) => p.categoria))];
  const categoriaUrl = new URLSearchParams(window.location.search).get("categoria");
  const estado = {
    categoria: categorias.includes(categoriaUrl) ? categoriaUrl : "Todos",
    busqueda: "",
    orden: "relevancia"
  };

  const chips = document.querySelector("[data-chips]");
  const buscador = document.querySelector("[data-buscador]");
  const selectorOrden = document.querySelector("[data-orden]");
  const contador = document.querySelector("[data-resultados]");
  const formBusqueda = document.querySelector("[data-form-busqueda]");
  const vacio = document.querySelector("[data-vacio]");
  const limpiar = document.querySelector("[data-limpiar]");

  function pintarChips() {
    if (!chips) return;
    chips.innerHTML = categorias
      .map(
        (categoria) =>
          `<button type="button" class="chip" data-categoria="${escaparHtml(categoria)}" aria-pressed="${categoria === estado.categoria}">${escaparHtml(categoria)}</button>`
      )
      .join("");
  }

  function alternarChips() {
    if (!chips) return;
    chips.querySelectorAll("[data-categoria]").forEach((boton) => {
      boton.setAttribute("aria-pressed", String(boton.dataset.categoria === estado.categoria));
    });
  }

  function visibles() {
    const consulta = normalizarTexto(estado.busqueda);
    let lista = productos.filter((p) => {
      const pasaCategoria = estado.categoria === "Todos" || p.categoria === estado.categoria;
      if (!pasaCategoria) return false;
      if (!consulta) return true;
      const heno = normalizarTexto(
        [p.nombre, p.gancho, p.descripcion, p.categoria, p.etiqueta || "", p.sku || ""].join(" ")
      );
      return consulta.split(/\s+/).every((palabra) => heno.includes(palabra));
    });

    if (estado.orden === "precio-asc") lista = [...lista].sort((a, b) => a.precio - b.precio);
    else if (estado.orden === "precio-desc") lista = [...lista].sort((a, b) => b.precio - a.precio);
    else if (estado.orden === "descuento") {
      lista = [...lista].sort((a, b) => T.descuentoPorcentaje(b) - T.descuentoPorcentaje(a));
    } else if (estado.orden === "nombre") {
      lista = [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    }
    return lista;
  }

  function pintar() {
    const lista = visibles();
    grid.innerHTML = lista.map((p) => tarjetaProducto(p)).join("");
    if (contador) {
      if (!lista.length) {
        contador.textContent = "0 problemas encontrados";
      } else if (estado.categoria === "Todos" && !estado.busqueda) {
        contador.textContent = `${lista.length} problemas en liquidación`;
      } else {
        contador.textContent = `${lista.length} de ${productos.length} problemas`;
      }
    }
    if (vacio) vacio.hidden = lista.length > 0;
    grid.hidden = lista.length === 0;
  }

  function restablecer() {
    estado.categoria = "Todos";
    estado.busqueda = "";
    estado.orden = "relevancia";
    if (buscador) buscador.value = "";
    if (selectorOrden) selectorOrden.value = "relevancia";
    alternarChips();
    pintar();
    if (buscador) buscador.focus({ preventScroll: true });
  }

  pintarChips();

  if (chips) {
    chips.addEventListener("click", (evento) => {
      const boton = evento.target.closest("[data-categoria]");
      if (!boton) return;
      estado.categoria = boton.dataset.categoria;
      alternarChips();
      pintar();
    });
  }

  if (buscador) {
    buscador.addEventListener("input", () => {
      estado.busqueda = buscador.value.trim();
      pintar();
    });
  }

  if (formBusqueda) {
    formBusqueda.addEventListener("submit", (evento) => {
      evento.preventDefault();
      if (buscador) {
        estado.busqueda = buscador.value.trim();
        pintar();
      }
    });
  }

  if (selectorOrden) {
    selectorOrden.addEventListener("change", () => {
      estado.orden = selectorOrden.value;
      pintar();
    });
  }

  if (limpiar) limpiar.addEventListener("click", restablecer);

  pintar();
})();
