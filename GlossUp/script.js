let carrito = [];
let total = 0;

function agregarCarrito(nombre, precio) {
  carrito.push({ nombre, precio });
  total += precio;

  // Guardar en localStorage (para que no se borre al cambiar de página)
  localStorage.setItem("carrito", JSON.stringify(carrito));
  localStorage.setItem("total", total);

  alert(nombre + " agregado al carrito!");
}

// Mostrar carrito en la página carrito.html
window.onload = function () {
  if (document.getElementById("lista-carrito")) {
    carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    total = localStorage.getItem("total") || 0;

    let lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";
    carrito.forEach(item => {
      let li = document.createElement("li");
      li.textContent = item.nombre + " - $" + item.precio;
      lista.appendChild(li);
    });

    document.getElementById("total").textContent = total;
  }
};
