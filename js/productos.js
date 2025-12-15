// ------------------- DATOS DE PRODUCTOS -------------------
const data = [
  { id: 1, title: "Airpods", price: 100, image: "../media/airpods.jpeg" },
  { id: 2, title: "Airpodsmax", price: 300, image: "../media/airpodsmax.jpeg" },
  { id: 3, title: "Battery Pack", price: 50, image: "../media/batterypack.jpeg" },
  { id: 4, title: "Cargador Tipo C", price: 20, image: "../media/cargadortipoc.jpeg" },
  { id: 5, title: "Game Slim", price: 400, image: "../media/game.jpeg" },
  { id: 6, title: "Parlante JBL", price: 150, image: "../media/parlante.jpeg" }
];

// ------------------- VARIABLES -------------------
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const productos = document.getElementById("productos");

// ------------------- CARGAR PRODUCTOS -------------------
function cargarProductos() {
  productos.innerHTML = "";
  data.forEach(producto => {
    productos.innerHTML += `
      <div class="card">
        <img src="${producto.image}" class="imagen" />
        <h5>${producto.title}</h5>
        <p>$${producto.price}</p>
        <button class= "boton "type="button" onclick="agregarAlCarrito(${producto.id})"><strong>Añadir al carrito</strong>
        </button>
      </div>
    `;
  });
}

// ------------------- FUNCIONES DEL CARRITO -------------------
function agregarAlCarrito(idProducto) {
  const producto = data.find(p => p.id === idProducto);
  if (!producto) return;

  const item = carrito.find(p => p.id === idProducto);

  if (item) {
    item.cantidad++;
  } else {
    carrito.push({ ...producto, cantidad: 1 });
  }

  guardarCarrito();
  actualizarCarrito();

// ------------------- ANIMAR ICONO -------------------
const icono = document.getElementById("cart-icon");
icono.classList.add("animate__animated", "animate__bounce");

setTimeout(() => {
  icono.classList.remove("animate__animated", "animate__bounce");
}, 800);
mostrarToast();


}

function actualizarCarrito() {
  const contenedor = document.getElementById("cart-items");
  contenedor.innerHTML = "";

  let total = 0;

  carrito.forEach(item => {
    total += item.price * item.cantidad;

    contenedor.innerHTML += `
  <div class="cart-item animate__animated animate__fadeInRight">
    <img src="${item.image}" class="cart-img" alt="${item.title}">

    <div class="item-info">
      <div class="item-title">${item.title}</div>
      <div class="item-price">$${item.price}</div>
    </div>

    <div class="item-controls">
      <button class="qty-btn" onclick="cambiarCantidad(${item.id}, -1)">−</button>
      <span class="qty-number">${item.cantidad}</span>
      <button class="qty-btn" onclick="cambiarCantidad(${item.id}, 1)">+</button>
    </div>

  </div>
`;

  });

  document.getElementById("cart-total").textContent = total;
  document.getElementById("cart-count").textContent = carrito.reduce((sum, p) => sum + p.cantidad, 0);
}

function cambiarCantidad(id, cambio) {
  const item = carrito.find(p => p.id === id);
  if (!item) return;

  item.cantidad += cambio;
  if (item.cantidad <= 0) {
    carrito = carrito.filter(p => p.id !== id);
  }

  guardarCarrito();
  actualizarCarrito();
  
}


function guardarCarrito() {
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

function vaciarCarrito() {
  carrito = [];
  localStorage.removeItem("carrito");
  actualizarCarrito();
}

// ------------------- SIDEBAR -------------------
document.getElementById("cart-icon").addEventListener("click", () => {
  document.getElementById("cart-sidebar").classList.add("active");
});

document.getElementById("close-cart").addEventListener("click", () => {
  document.getElementById("cart-sidebar").classList.remove("active");
});

document.getElementById("clear-cart").addEventListener("click", () => {
    if (confirm("¿Seguro que querés vaciar el carrito?")) {
        vaciarCarrito();
    }
});


document.addEventListener("DOMContentLoaded", () => {
  cargarProductos();
  actualizarCarrito();
});


function mostrarToast() {
  const toast = document.getElementById("toast");
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

