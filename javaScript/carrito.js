// ---- Función para obtener el carrito desde localStorage ----
function getCarrito() {
  return JSON.parse(localStorage.getItem("carrito")) || [];
}

// ---- Guardar carrito en localStorage ----
function saveCarrito(carrito) {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// ---- Agregar producto ----
function addToCarrito(nombre, precio) {
  let carrito = getCarrito();
  let producto = carrito.find(p => p.nombre === nombre);

  if (producto) {
    producto.cantidad++;
  } else {
    carrito.push({ nombre, precio, cantidad: 1 });
  }

  saveCarrito(carrito);
  alert(nombre + " agregado al carrito");
}

// ---- Eliminar producto ----
function removeFromCarrito(nombre) {
  let carrito = getCarrito().filter(p => p.nombre !== nombre);
  saveCarrito(carrito);
  renderCarrito();
}

// ---- Renderizar carrito (para carrito.html) ----
function renderCarrito() {
  let carrito = getCarrito();
  let contenedor = document.getElementById("carrito");
  let totalContenedor = document.getElementById("total");

  if (!contenedor) return; // Evita error en catalogo.html

  contenedor.innerHTML = "";

  if (carrito.length === 0) {
    contenedor.innerHTML = "<p>El carrito está vacío</p>";
    totalContenedor.innerHTML = "";
    return;
  }

  let total = 0;

  carrito.forEach(producto => {
    let item = document.createElement("div");
    item.classList.add("d-flex", "justify-content-between", "align-items-center", "mb-2");
    item.innerHTML = `
      <span>${producto.nombre} (x${producto.cantidad}) - $${producto.precio * producto.cantidad} CLP</span>
      <button class="btn btn-danger btn-sm">Eliminar</button>
    `;

    item.querySelector("button").addEventListener("click", () => removeFromCarrito(producto.nombre));

    contenedor.appendChild(item);
    total += producto.precio * producto.cantidad;
  });

  totalContenedor.innerHTML = `Total: $${total} CLP`;
}

// ---- Detectar clicks en catalogo.html ----
document.addEventListener("DOMContentLoaded", () => {
  // Si estamos en el catálogo, enganchar botones
  document.querySelectorAll("article").forEach(article => {
    let nombre = article.querySelector("h3").innerText;
    let precioTexto = article.querySelector("p").innerText;
    let precio = parseInt(precioTexto.replace(/[^0-9]/g, "")); // limpiar número

    let boton = article.querySelector("button");
    boton.addEventListener("click", () => addToCarrito(nombre, precio));
  });

  // Si estamos en carrito.html, renderizar carrito
  renderCarrito();
});
