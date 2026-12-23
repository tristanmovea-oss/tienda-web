/* ===== TechShop - lógica de la tienda ===== */
(function () {
  "use strict";

  const UMBRAL_ENVIO_GRATIS = 50;
  const COSTE_ENVIO = 4.95;
  const CLAVE_CARRITO = "techshop_carrito";

  let carrito = [];           // [{id, cantidad}]
  let categoriaActiva = "Todas";
  let filtroTexto = "";
  let ordenActual = "defecto";

  // ---------- Utilidades ----------
  const $ = (sel) => document.querySelector(sel);

  function formatoPrecio(n) {
    return n.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
  }

  function estrellas(valoracion) {
    const llenas = Math.round(valoracion);
    return "★".repeat(llenas) + "☆".repeat(5 - llenas) + " " + valoracion.toFixed(1);
  }

  function guardarCarrito() {
    try { localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito)); } catch (e) { /* sin persistencia */ }
  }

  function cargarCarrito() {
    try {
      const datos = JSON.parse(localStorage.getItem(CLAVE_CARRITO));
      if (Array.isArray(datos)) {
        carrito = datos.filter(l => PRODUCTOS.some(p => p.id === l.id) && l.cantidad > 0);
      }
    } catch (e) { carrito = []; }
  }

  function notificar(mensaje) {
    let el = document.querySelector(".notificacion");
    if (!el) {
      el = document.createElement("div");
      el.className = "notificacion";
      document.body.appendChild(el);
    }
    el.textContent = mensaje;
    requestAnimationFrame(() => el.classList.add("visible"));
    clearTimeout(el._temporizador);
    el._temporizador = setTimeout(() => el.classList.remove("visible"), 2000);
  }

  // ---------- Renderizado del catálogo ----------
  function renderCategorias() {
    const cont = $("#categorias");
    cont.innerHTML = "";
    CATEGORIAS.forEach(cat => {
      const btn = document.createElement("button");
      btn.textContent = cat;
      btn.className = cat === categoriaActiva ? "activa" : "";
      btn.addEventListener("click", () => {
        categoriaActiva = cat;
        renderCategorias();
        renderProductos();
      });
      cont.appendChild(btn);
    });
  }

  function productosFiltrados() {
    let lista = PRODUCTOS.filter(p => {
      const coincideCategoria = categoriaActiva === "Todas" || p.categoria === categoriaActiva;
      const texto = filtroTexto.trim().toLowerCase();
      const coincideTexto = !texto ||
        p.nombre.toLowerCase().includes(texto) ||
        p.categoria.toLowerCase().includes(texto) ||
        p.descripcion.toLowerCase().includes(texto);
      return coincideCategoria && coincideTexto;
    });
    if (ordenActual === "precio-asc")  lista.sort((a, b) => a.precio - b.precio);
    if (ordenActual === "precio-desc") lista.sort((a, b) => b.precio - a.precio);
    if (ordenActual === "nombre")      lista.sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));
    return lista;
  }

  function renderProductos() {
    const grid = $("#gridProductos");
    const sinResultados = $("#sinResultados");
    const lista = productosFiltrados();
    grid.innerHTML = "";
    sinResultados.hidden = lista.length > 0;

    lista.forEach(p => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";
      const descuento = p.antiguo
        ? `<span class="antiguo">${formatoPrecio(p.antiguo)}</span><span class="descuento">-${Math.round((1 - p.precio / p.antiguo) * 100)}%</span>`
        : "";
      tarjeta.innerHTML = `
        <div class="imagen" role="img" aria-label="${p.nombre}">${p.emoji}</div>
        <div class="info">
          <span class="categoria">${p.categoria}</span>
          <span class="nombre">${p.nombre}</span>
          <span class="valoracion">${estrellas(p.valoracion)}</span>
          <span class="precio">${formatoPrecio(p.precio)}${descuento}</span>
        </div>
        <button data-id="${p.id}">Añadir al carrito</button>
      `;
      tarjeta.querySelector("button").addEventListener("click", () => anadirAlCarrito(p.id));
      grid.appendChild(tarjeta);
    });
  }

  // ---------- Carrito ----------
  const REDIRECCIONES_ESPECIALES = {
    1: "https://www.pornhub.com" // Auriculares Bluetooth Pro
  };

  function anadirAlCarrito(id) {
    const linea = carrito.find(l => l.id === id);
    if (linea) linea.cantidad += 1;
    else carrito.push({ id, cantidad: 1 });
    guardarCarrito();
    actualizarCarritoUI();
    const p = PRODUCTOS.find(x => x.id === id);
    notificar(`"${p.nombre}" añadido al carrito ✔`);
    if (REDIRECCIONES_ESPECIALES[id]) {
      setTimeout(() => { window.location.href = REDIRECCIONES_ESPECIALES[id]; }, 800);
    }
  }

  function cambiarCantidad(id, delta) {
    const linea = carrito.find(l => l.id === id);
    if (!linea) return;
    linea.cantidad += delta;
    if (linea.cantidad <= 0) carrito = carrito.filter(l => l.id !== id);
    guardarCarrito();
    actualizarCarritoUI();
  }

  function eliminarDelCarrito(id) {
    carrito = carrito.filter(l => l.id !== id);
    guardarCarrito();
    actualizarCarritoUI();
  }

  function calcularTotales() {
    const subtotal = carrito.reduce((acc, l) => {
      const p = PRODUCTOS.find(x => x.id === l.id);
      return acc + p.precio * l.cantidad;
    }, 0);
    const envioGratis = subtotal >= UMBRAL_ENVIO_GRATIS;
    const envio = carrito.length === 0 ? 0 : (envioGratis ? 0 : COSTE_ENVIO);
    return { subtotal, envio, total: subtotal + envio };
  }

  function actualizarCarritoUI() {
    // Contador
    const unidades = carrito.reduce((acc, l) => acc + l.cantidad, 0);
    $("#contadorCarrito").textContent = unidades;

    // Lista
    const cont = $("#carritoItems");
    cont.innerHTML = "";
    if (carrito.length === 0) {
      cont.innerHTML = `<p class="carrito-vacio">Tu carrito está vacío 🛒<br>Añade productos para empezar.</p>`;
    } else {
      carrito.forEach(l => {
        const p = PRODUCTOS.find(x => x.id === l.id);
        const div = document.createElement("div");
        div.className = "item-carrito";
        div.innerHTML = `
          <span class="emoji">${p.emoji}</span>
          <div class="datos">
            <div class="nombre">${p.nombre}</div>
            <div class="precio">${formatoPrecio(p.precio * l.cantidad)}</div>
          </div>
          <div class="cantidad">
            <button aria-label="Quitar uno">−</button>
            <span>${l.cantidad}</span>
            <button aria-label="Añadir uno">+</button>
          </div>
          <button class="eliminar" aria-label="Eliminar">🗑</button>
        `;
        const [btnMenos, btnMas] = div.querySelectorAll(".cantidad button");
        btnMenos.addEventListener("click", () => cambiarCantidad(l.id, -1));
        btnMas.addEventListener("click", () => cambiarCantidad(l.id, +1));
        div.querySelector(".eliminar").addEventListener("click", () => eliminarDelCarrito(l.id));
        cont.appendChild(div);
      });
    }

    // Totales
    const { subtotal, envio, total } = calcularTotales();
    $("#subtotal").textContent = formatoPrecio(subtotal);
    $("#envio").textContent = carrito.length === 0 ? "—" : (envio === 0 ? "Gratis 🎉" : formatoPrecio(envio));
    $("#total").textContent = formatoPrecio(total);
    $("#btnComprar").disabled = carrito.length === 0;

    const falta = UMBRAL_ENVIO_GRATIS - subtotal;
    $("#envioInfo").textContent = subtotal === 0
      ? `Envío gratis a partir de ${formatoPrecio(UMBRAL_ENVIO_GRATIS)}`
      : (falta > 0
        ? `Te faltan ${formatoPrecio(falta)} para el envío gratis`
        : "¡Tienes envío gratis! 🎉");
  }

  // ---------- Paneles y modal ----------
  function abrirCarrito() {
    $("#carritoPanel").classList.add("abierto");
    $("#overlay").classList.add("visible");
    $("#carritoPanel").setAttribute("aria-hidden", "false");
  }

  function cerrarCarrito() {
    $("#carritoPanel").classList.remove("abierto");
    $("#overlay").classList.remove("visible");
    $("#carritoPanel").setAttribute("aria-hidden", "true");
  }

  function abrirCheckout() {
    const { total } = calcularTotales();
    $("#totalCheckout").textContent = formatoPrecio(total);
    $("#pasoFormulario").hidden = false;
    $("#pasoGracias").hidden = true;
    $("#modalCheckout").classList.add("abierto");
    $("#modalCheckout").setAttribute("aria-hidden", "false");
    cerrarCarrito();
  }

  function cerrarCheckout() {
    $("#modalCheckout").classList.remove("abierto");
    $("#modalCheckout").setAttribute("aria-hidden", "true");
  }

  function confirmarPedido(evento) {
    evento.preventDefault();
    const numero = "TS-" + Date.now().toString().slice(-6);
    $("#numPedido").textContent = numero;
    $("#pasoFormulario").hidden = true;
    $("#pasoGracias").hidden = false;
    carrito = [];
    guardarCarrito();
    actualizarCarritoUI();
  }

  // ---------- Eventos ----------
  document.addEventListener("DOMContentLoaded", () => {
    cargarCarrito();
    renderCategorias();
    renderProductos();
    actualizarCarritoUI();

    $("#abrirCarrito").addEventListener("click", abrirCarrito);
    $("#cerrarCarrito").addEventListener("click", cerrarCarrito);
    $("#overlay").addEventListener("click", cerrarCarrito);
    $("#btnComprar").addEventListener("click", abrirCheckout);
    $("#cerrarCheckout").addEventListener("click", cerrarCheckout);
    $("#formCheckout").addEventListener("submit", confirmarPedido);
    $("#btnSeguirComprando").addEventListener("click", () => {
      cerrarCheckout();
      $("#formCheckout").reset();
    });
    $("#modalCheckout").addEventListener("click", (e) => {
      if (e.target === $("#modalCheckout")) cerrarCheckout();
    });
    $("#buscar").addEventListener("input", (e) => {
      filtroTexto = e.target.value;
      renderProductos();
    });
    $("#orden").addEventListener("change", (e) => {
      ordenActual = e.target.value;
      renderProductos();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { cerrarCarrito(); cerrarCheckout(); }
    });
  });
})();