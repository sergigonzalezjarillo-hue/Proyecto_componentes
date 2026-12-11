// Firma esperada:
export function crearProductCard(producto, cantidadActual, onCambiarCantidad) {
  const card = document.createElement("article");
  card.className = "product-card";

  // ... creación de nodos internos y eventos ...
  // Al pulsar "+" o "-", el componente NO modifica los datos por su cuenta;
  // avisa hacia arriba llamando al callback:
  // onCambiarCantidad(producto.id, cantidadActual + 1);

  return card;
}