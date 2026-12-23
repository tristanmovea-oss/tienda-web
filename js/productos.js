/* Catálogo de productos de demostración */
const PRODUCTOS = [
  { id: 1,  nombre: "Auriculares Bluetooth Pro", categoria: "Audio",    precio: 59.99,  antiguo: 79.99,  emoji: "🎧", valoracion: 4.5, stock: 12, descripcion: "Cancelación de ruido activa, 30 h de batería." },
  { id: 2,  nombre: "Altavoz portátil",          categoria: "Audio",    precio: 34.50,  emoji: "🔊",      valoracion: 4.2, stock: 25, descripcion: "Resistente al agua, Bluetooth 5.3." },
  { id: 3,  nombre: "Micrófono USB",             categoria: "Audio",    precio: 45.00,  emoji: "🎤",      valoracion: 4.0, stock: 8,  descripcion: "Ideal para podcasts y streaming." },
  { id: 4,  nombre: "Teclado mecánico",          categoria: "Informática", precio: 89.99, antiguo: 99.99, emoji: "⌨️",    valoracion: 4.7, stock: 6,  descripcion: "Switches rojos, retroiluminación RGB." },
  { id: 5,  nombre: "Ratón inalámbrico",         categoria: "Informática", precio: 24.90,  emoji: "🖱️",    valoracion: 4.3, stock: 30, descripcion: "Silencioso, 3 botones programables." },
  { id: 6,  nombre: "Monitor 27 pulgadas",       categoria: "Informática", precio: 219.00, antiguo: 259.00, emoji: "🖥️",   valoracion: 4.6, stock: 4,  descripcion: "Full HD, 75 Hz, bordes ultrafinos." },
  { id: 7,  nombre: "Portátil 15\" SSD",         categoria: "Informática", precio: 549.00, emoji: "💻",     valoracion: 4.4, stock: 3,  descripcion: "16 GB RAM, 512 GB SSD, ideal para estudio y oficina." },
  { id: 8,  nombre: "Memoria USB 128 GB",        categoria: "Informática", precio: 12.99,  emoji: "💾",      valoracion: 4.1, stock: 50, descripcion: "Transferencia rápida USB 3.2." },
  { id: 9,  nombre: "Smartphone X20",            categoria: "Móviles",  precio: 399.00,  antiguo: 449.00, emoji: "📱",    valoracion: 4.5, stock: 10, descripcion: "Pantalla AMOLED, doble cámara, 128 GB." },
  { id: 10, nombre: "Funda silicona",            categoria: "Móviles",  precio: 9.99,    emoji: "📲",      valoracion: 3.9, stock: 80, descripcion: "Protección antigolpes, varios colores." },
  { id: 11, nombre: "Smartwatch Fit",            categoria: "Móviles",  precio: 79.99,   emoji: "⌚",      valoracion: 4.2, stock: 15, descripcion: "Monitor cardíaco, GPS, 7 días de autonomía." },
  { id: 12, nombre: "Cargador rápido 65W",       categoria: "Móviles",  precio: 29.90,   emoji: "🔌",      valoracion: 4.6, stock: 40, descripcion: "Carga USB-C para móvil y portátil." },
  { id: 13, nombre: "Silla ergonómica",          categoria: "Hogar",    precio: 149.00,  antiguo: 189.00, emoji: "🪑",    valoracion: 4.4, stock: 5,  descripcion: "Soporte lumbar, regulable en altura." },
  { id: 14, nombre: "Lámpara de escritorio",     categoria: "Hogar",    precio: 25.50,   emoji: "💡",      valoracion: 4.0, stock: 20, descripcion: "Luz LED regulable, 3 temperaturas de color." },
  { id: 15, nombre: "Cafetera espresso",         categoria: "Hogar",    precio: 99.00,   emoji: "☕",      valoracion: 4.7, stock: 7,  descripcion: "15 bares de presión, vaporizador de leche." },
  { id: 16, nombre: "Mochila urbana",            categoria: "Moda",     precio: 39.99,   emoji: "🎒",      valoracion: 4.3, stock: 18, descripcion: "Compartimento acolchado para portátil de 15\"." },
  { id: 17, nombre: "Gafas de sol polarizadas",  categoria: "Moda",     precio: 19.99,   emoji: "🕶️",    valoracion: 4.1, stock: 35, descripcion: "Protección UV400, estilo clásico." },
  { id: 18, nombre: "Sudadera con capucha",      categoria: "Moda",     precio: 27.95,   emoji: "🧥",      valoracion: 4.2, stock: 22, descripcion: "Algodón orgánico, unisex." },
  { id: 19, nombre: "Consola NextGen",           categoria: "Gaming",   precio: 499.00,  emoji: "🎮",      valoracion: 4.8, stock: 2,  descripcion: "4K a 120 fps, 1 TB SSD, con un mando incluido." },
  { id: 20, nombre: "Mando inalámbrico",         categoria: "Gaming",   precio: 59.99,   emoji: "🕹️",    valoracion: 4.5, stock: 14, descripcion: "Vibración HD, compatible PC y consola." },
  { id: 21, nombre: "Silla gamer",               categoria: "Gaming",   precio: 179.00,  antiguo: 219.00, emoji: "🪑",    valoracion: 4.3, stock: 6,  descripcion: "Reclinable 180°, reposacabezas y lumbar." },
  { id: 22, nombre: "Alfombrilla XXL",           categoria: "Gaming",   precio: 18.99,   emoji: "🖱️",    valoracion: 4.4, stock: 45, descripcion: "900x400 mm, borde antidesgaste." },
  { id: 23, nombre: "Libro: El arte de la guerra", categoria: "Libros", precio: 8.95,    emoji: "📚",     valoracion: 4.9, stock: 60, descripcion: "Edición de bolsillo con notas." },
  { id: 24, nombre: "Novela: La sombra del viento", categoria: "Libros", precio: 12.90,   emoji: "📖",     valoracion: 4.6, stock: 33, descripcion: "Éxito de ventas de Carlos Ruiz Zafón." },
];

const CATEGORIAS = ["Todas", ...new Set(PRODUCTOS.map(p => p.categoria))];