import { crearProducto } from "./components/ProductCard.js";
import { carrito } from "./components/OrderSummary.js";

const productos = [
  { id: 1, nombre: "Teclado Mecánico RGB", precio: 65, stock: 4, img: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Computer_keyboard_ES_layout.svg" },
  { id: 2, nombre: "Ratón Inalámbrico Pro", precio: 45, stock: 2, img: "https://www.legami.com/dw/image/v2/BDSQ_PRD/on/demandware.static/-/Sites-legami-master-catalog/default/dw0ed4c5f5/images_legami/zoom/WMO0009_2.jpg?sw=824&sh=824" },
  { id: 3, nombre: "Alfombrilla XL", precio: 18, stock: 10, img: "https://turegalopersonal.com/183-home_default/alfombrilla-de-raton-personalizada-redonda.jpg" }
];

let seleccion = {
  1: 0,
  2: 0,
  3: 0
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
