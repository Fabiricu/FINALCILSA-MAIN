/* 
const productos = [
    {
        id: "remera-negra",
        titulo: "Remera de Algodón Negra",
        imagen: "./src/assets/img/remera.jpg",
        categoria: "remeras",
        precio: 8500
    },
    {
        id: "jean-azul",
        titulo: "Jean Slim Fit Azul",
        imagen: "./src/assets/img/jean-azul.jpg",
        categoria: "jeans",
        "precio": 15000
    },
    {
        id: "abrigo-puffer",
        titulo: "Abrigo Puffer Rojo",
        imagen: "./src/assets/img/abrigo-rojo.jpg",
        categoria: "abrigos",
        precio: 22000
    }
]; */

const contenedorProductos = document.querySelector("#contenedor-productos");

function cargarProductos() {
    contenedorProductos.innerHTML = "";
    productos.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("card", "text-center", "mb-3");
        div.style.width = "18rem";
        div.innerHTML = `
            <div class="card-body">
                <h5 class="card-title">${producto.titulo}</h5>
                <p class="card-text mb-3">
                    Descripción del producto.
                </p>
                <p>$${producto.precio}</p>
                <button class="btn btn-primary" id="${producto.id}">Agregar al carrito</button>
                <img src="${producto.imagen}" class="card-img-top" alt="${producto.titulo}">
            </div>
        `;
        contenedorProductos.append(div);
    });
}

cargarProductos();

// Shopping Cart Logic
let productosEnCarrito = [];

function agregarAlCarrito(e) {
    const idBoton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idBoton);
    
    // Check if product is already in the cart
    const productoExistente = productosEnCarrito.find(producto => producto.id === idBoton);
    
    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }
    
    // Save to localStorage
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

// Attach event listeners to all "Agregar al carrito" buttons
const botonesAgregar = document.querySelectorAll(".btn-primary");
botonesAgregar.forEach(boton => {
    boton.addEventListener("click", agregarAlCarrito);
});