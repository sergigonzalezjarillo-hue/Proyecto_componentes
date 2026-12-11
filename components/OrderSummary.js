// Ejemplo de objeto que recibe desde main.js:
// resumen = { totalUnidades: 2, importeTotal: 110, envioGratis: true }

export function carrito(resumen, onVaciarCarrito) {
  const panel = document.createElement("div");
  panel.className = "order-summary";

  // ... pinta los totales y conecta el botón al callback onVaciarCarrito() ...

  return panel;
}