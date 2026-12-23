// Test rápido de la redirección de auriculares (Node con DOM simulado)
let nav = "";
global.window = { location: { set href(v) { nav = v; }, get href() { return nav; } } };
global.localStorage = { getItem() { return null; }, setItem() {} };
global.requestAnimationFrame = (f) => f();
const timeouts = [];
global.setTimeout = (f) => timeouts.push(f);
const elStub = () => {
  const el = {
    _html: "", textContent: "", hidden: false, value: "",
    classList: { add() {}, remove() {} },
    setAttribute() {}, appendChild() {},
    _handlers: {},
    dataset: {},
    addEventListener(ev, fn) { el._handlers[ev] = fn; },
    querySelector(sel) {
      if (sel === "button") return el._boton || (el._boton = elStub());
      return elStub();
    },
    querySelectorAll() { return [elStub(), elStub()]; }
  };
  Object.defineProperty(el, "innerHTML", {
    get() { return el._html; },
    set(v) { el._html = v; }
  });
  return el;
};
let domReady = null;
const creados = [];
global.document = {
  addEventListener(ev, fn) { if (ev === "DOMContentLoaded") domReady = fn; },
  querySelector: () => elStub(),
  createElement: () => { const el = elStub(); creados.push(el); return el; }
};

const fs = require("fs");
const vm = require("vm");
const ctx = vm.createContext({
  window: global.window, localStorage: global.localStorage,
  requestAnimationFrame: global.requestAnimationFrame, setTimeout: global.setTimeout,
  clearTimeout: () => {}, document: global.document, console
});
vm.runInContext(
  fs.readFileSync("js/productos.js", "utf8") +
  "\nglobalThis.__PRODUCTOS = PRODUCTOS;\n" +
  fs.readFileSync("js/app.js", "utf8"),
  ctx
);
const PRODUCTOS = ctx.__PRODUCTOS;

domReady(); // inicializar la app
console.log("Producto id 1:", PRODUCTOS[0].nombre);

// El primer producto renderizado es el id 1 (auriculares).
// Su tarjeta es un <article>; el botón de añadir es el primer elemento creado con handler click.
// La tarjeta de los auriculares tiene el nombre en su innerHTML; su botón
// (devuelto por querySelector("button")) recibe el handler de click.
const tarjeta = creados.find(el => el._html.includes("Auriculares Bluetooth Pro"));
if (!tarjeta) { console.log("No se encontro la tarjeta de los auriculares"); process.exit(1); }
const boton = tarjeta.querySelector("button");
if (!boton._handlers.click) { console.log("El boton no tiene handler de click"); process.exit(1); }
boton._handlers.click(); // simula el clic en "Añadir al carrito"
timeouts.forEach(f => f());
console.log("Redireccion tras anadir auriculares:", nav || "NINGUNA");