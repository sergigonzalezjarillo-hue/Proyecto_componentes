export function carrito(resumen, vaciarCarrito) {
  const panel = document.createElement("div");
  panel.className = "order-summary";

  const titulo = document.createElement("h2");
  titulo.textContent = "Resumen del pedido";
  
  const pUnidades = document.createElement("p");
  pUnidades.textContent = "Artículos seleccionados: " + resumen.totalUnidades;

  const pTotal = document.createElement("p");
  pTotal.className = "total-importe";
  pTotal.textContent = "Importe total: " + resumen.importeTotal + " €";

  const pEnvio = document.createElement("p");
  pEnvio.className = "estado-envio";

  if (resumen.envioGratis) {
    pEnvio.textContent = "Envío gratuito aplicado";
    pEnvio.classList.add("envio-gratis");
  } else {
    pEnvio.textContent = "Te faltan " + resumen.faltaParaEnvioGratis + " € para envío gratuito";
  }

  const btnVaciar = document.createElement("button");
  btnVaciar.type = "button";
  btnVaciar.className = "btn-vaciar";
  btnVaciar.textContent = "Vaciar carrito";

  btnVaciar.addEventListener("click", () => {
    vaciarCarrito();
  });

  panel.append(titulo, pUnidades, pTotal, pEnvio, btnVaciar);
  
  return panel;
}