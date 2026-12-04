let carrito = [];
const botones = document.querySelectorAll(".agregar");
const lista = document.getElementById("listaCarrito");
const totalCarrito = document.getElementById("total");
const cantidad = document.getElementById("cantidad");
const btnVaciar = document.getElementById("btnVaciar");
const btnTema = document.getElementById("btnTema");

botones.forEach(function(boton) {
 boton.addEventListener("click", function() {
 const nombre = boton.dataset.nombre;
 const precio = Number(boton.dataset.precio);
 carrito.push({ nombre: nombre, precio: precio });
 actualizarCarrito();
 });
});

function actualizarCarrito() {
 lista.innerHTML = "";
 let total = 0;
 if (carrito.length === 0) {
 const mensaje = document.createElement("li");
 mensaje.textContent = "El carrito esta vacio";
 lista.appendChild(mensaje);
 }
 carrito.forEach(function(producto) {
 const elemento = document.createElement("li");
 elemento.textContent = producto.nombre + " - $" +
 producto.precio.toLocaleString("es-CO");
 lista.appendChild(elemento);
 total += producto.precio;
 });
 totalCarrito.textContent = total.toLocaleString("es-CO");
 cantidad.textContent = carrito.length;
}

btnVaciar.addEventListener("click", function() {
 carrito = [];
 actualizarCarrito();
});

btnTema.addEventListener("click", function() {
 document.body.classList.toggle("oscuro");
 if (document.body.classList.contains("oscuro")) {
 btnTema.textContent = "Modo claro";
 } else {
 btnTema.textContent = "Modo oscuro";
 }
});

actualizarCarrito();
