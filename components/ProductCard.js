export function crearProducto(producto, cantidadActual, onCambiarCantidad) {
  const card = document.createElement("article");
  card.className = "product-card";

  const disponibles = producto.stock - cantidadActual;

  const titulo = document.createElement("h3");
  titulo.textContent = producto.nombre;

  const pPrecio = document.createElement("p");
  pPrecio.className = "precio";
  pPrecio.textContent = producto.precio + " €";

  const pImg = document.createElement("img");
  pImg.className = "imagen"
  pImg.src = producto.img;
  pImg.alt = producto.nombre;

  const pStock = document.createElement("p");
  pStock.className = "stock";
  pStock.textContent = "Stock disponible: " + disponibles;

  card.append(titulo, pImg, pPrecio, pStock);

  if (disponibles <= 2) {
    const avisoStock = document.createElement("span");
    avisoStock.className = "alerta-stock";
    avisoStock.textContent = "¡Últimas unidades!";
    card.appendChild(avisoStock);
  }

  const controles = document.createElement("div");
  controles.className = "controles-cantidad";

  const btnMenos = document.createElement("button");
  btnMenos.type = "button";
  btnMenos.textContent = "-";
  btnMenos.disabled = cantidadActual === 0;

  const spanCantidad = document.createElement("span");
  spanCantidad.className = "cantidad-actual";
  spanCantidad.textContent = cantidadActual;

  const btnMas = document.createElement("button");
  btnMas.type = "button";
  btnMas.textContent = "+";
  btnMas.disabled = cantidadActual >= producto.stock;

  btnMenos.addEventListener("click", () => {
    onCambiarCantidad(producto.id, cantidadActual - 1);
  });

  btnMas.addEventListener("click", () => {
    onCambiarCantidad(producto.id, cantidadActual + 1);
  });

  controles.append(btnMenos, spanCantidad, btnMas);
  card.appendChild(controles);

  return card;
}
