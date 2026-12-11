import { crearProducto } from "./components/ProductCard.js";
import { carrito } from "./components/OrderSummary.js";

const productos = [
  { id: 1, nombre: "Teclado Mecánico RGB", precio: 65, stock: 4, img: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Computer_keyboard_ES_layout.svg" },
  { id: 2, nombre: "Ratón Inalámbrico Pro", precio: 45, stock: 2, img: "https://www.legami.com/dw/image/v2/BDSQ_PRD/on/demandware.static/-/Sites-legami-master-catalog/default/dw0ed4c5f5/images_legami/zoom/WMO0009_2.jpg?sw=824&sh=824" },
  { id: 3, nombre: "Alfombrilla XL", precio: 18, stock: 10, img: "https://turegalopersonal.com/183-home_default/alfombrilla-de-raton-personalizada-redonda.jpg" },
  
  { id: 4, nombre: "Auriculares Gaming 7.1", precio: 55, stock: 6, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjNFZcT8RoNjJxlUm9SNgpsZqV6gyQ2rFpvlGXddncxnHvMNmBeLEav_g&s=10" },
  { id: 5, nombre: "Monitor Curvo 27 Pulgadas", precio: 220, stock: 3, img: "https://img.magnific.com/fotos-premium/viejo-monitor-computadora-aislado-blanco_392895-297028.jpg?semt=ais_hybrid&w=740&q=80" },
  { id: 6, nombre: "Webcam Full HD 1080p", precio: 40, stock: 8, img: "https://dlcdnwebimgs.asus.com/gain/818d26a5-2d8b-49e3-8381-86fb5945d8cd/" },
  { id: 7, nombre: "Micrófono Condensador USB", precio: 75, stock: 5, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAYd_wOFQJjfXr8lyZl5iR4feDYk6LIgQEbL9cjML4JkGUmEN5bXII_6P9&s=10" },
  { id: 8, nombre: "Altavoces Estéreo RGB", precio: 32, stock: 12, img: "https://st5.depositphotos.com/27209332/63155/i/450/depositphotos_631550636-stock-photo-paranaque-dec-toyota-wigo-car.jpg" }
];

let seleccion = {
  1: 0,
  2: 0,
  3: 0,
  4: 0,
  5: 0,
  6: 0,
  7: 0,
  8: 0
};

vaciarSeleccion();
function vaciarSeleccion() {
  seleccion = Object.fromEntries(productos.map((p) => [p.id, 0]));
}

function cambiarCantidad(idProducto, nuevaCantidad) {
  const producto = productos.find((p) => p.id === idProducto);
  
  if (producto){
    seleccion[idProducto] = Math.max(0, Math.min(nuevaCantidad, producto.stock));
    render();
  }
}

function vaciarCarrito() {
  vaciarSeleccion();
  render();
}

function calcularResumen() {
  let totalUnidades = 0;
  let centimos = 0;

  for (const p of productos) {
    const cantidad = seleccion[p.id];
    totalUnidades += cantidad;
    centimos += Math.round(p.precio * 100) * cantidad;
  }

  const importeTotal = centimos / 100;
  const envioGratis = importeTotal > 100;
  if (!envioGratis)
    var faltaParaEnvioGratis = Math.round((100 - importeTotal) * 100) / 100;

  return { totalUnidades, importeTotal, envioGratis, faltaParaEnvioGratis };
}



const contenedorCatalogo = document.getElementById("catalogo");
const contenedorResumen = document.getElementById("resumen");

function render() {
  const tarjetas = productos.map((p) =>
    crearProducto(p, seleccion[p.id], cambiarCantidad)
  );
  
  contenedorCatalogo.replaceChildren(...tarjetas);
  contenedorResumen.replaceChildren(carrito(calcularResumen(), vaciarCarrito));
}

render();
