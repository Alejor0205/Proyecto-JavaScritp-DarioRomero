const nombresCategorias = {
    "men's clothing": "Abrigos",
    "women's clothing": "Camisetas",
    "jewelery": "Joyería",
    "electronics": "Electrónica"
};

let productos = [];
let favorito = [];

fetch("https://fakestoreapi.com/products")
    .then(response => response.json())
    .then(data => {
        productos = data;
        cargarProductos(productos);
    });

const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito");
let botonesFavorito = document.querySelectorAll(".producto-favorito");

botonesCategorias.forEach(boton => boton.addEventListener("click", () => {
    const aside = document.querySelector("aside");
    if (aside) aside.classList.remove("aside-visible");
}));

botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {
        botonesCategorias.forEach(boton => boton.classList.remove("active"));
        e.currentTarget.classList.add("active");

        const categoriaId = e.currentTarget.id;

        if (categoriaId !== "todos") {
            const productosFiltrados = productos.filter(producto => producto.category === categoriaId);
            tituloPrincipal.innerText = nombresCategorias[categoriaId] || categoriaId;
            cargarProductos(productosFiltrados);
        } else {
            tituloPrincipal.innerText = "Todos los productos";
            cargarProductos(productos);
        }
    });
});

function cargarProductos(productosElegidos) {
    contenedorProductos.innerHTML = "";

    productosElegidos.forEach(producto => {
        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <div class="contenedor-de-imagen"> 
                <img class="producto-imagen" src="${producto.image}" alt="${producto.title}">
            </div>
            <div class="producto-detalles">
                <h3 class="producto-titulo">${producto.title}</h3>
                <div class="linea-precio-ranking">
                    <p class="producto-precio">$${producto.price}</p>
                    <p class="producto-rating"> Ranking: ${producto.rating.rate}</p>
                </div>
                <div class= botonesProductos>
                <button class="producto-agregar" id="${producto.id}">Agregar</button>
                <button class="producto-favorito" id="${producto.id}">Favorito</button> </div>
            </div>
        `;
        contenedorProductos.append(div);
    });

    actualizarBotonesAgregar();
}

function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");

    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });
}

let productosEnCarrito;

let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");

if (productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
} else {
    productosEnCarrito = [];
}

function agregarAlCarrito(e) {
    Toastify({
        text: "Producto agregado",
        duration: 3000,
        close: true,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
        style: {
          background: "linear-gradient(to right, #3366a8, #5c76e9)",
          borderRadius: "2rem",
          textTransform: "uppercase",
          fontSize: ".75rem"
        },
        offset: {
            x: '1.5rem',
            y: '1.5rem'
          },
        onClick: function(){} 
      }).showToast();

    const idBoton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id == idBoton);

    if(productosEnCarrito.some(producto => producto.id == idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id == idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }

    actualizarNumerito();

    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}

let productosEnFavoritos = JSON.parse(localStorage.getItem("productos")) || [];

function agregarFavoritos(e) {
    Toastify({
        text: "Producto agregado",
        duration: 3000,
        close: true,
        gravity: "top",
        position: "right",
        stopOnFocus: true,
        style: {
          background: "linear-gradient(to right, #3366a8, #5c76e9)",
          borderRadius: "2rem",
          textTransform: "uppercase",
          fontSize: ".75rem"
        },
        offset: {
            x: '1.5rem',
            y: '1.5rem'
          },
        onClick: function(){} 
      }).showToast();
    
    const idBoton = e.currentTarget.id;
    const productoFavoritos = productos.find(producto => producto.id == idBoton);
    
    if(productosEnCarrito.some(producto => producto.id == idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id == idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        productoFavoritos.cantidad = 1;
        productosEnCarrito.push(productoFavoritos);
    }

    if(productosEnCarrito.some(producto => producto.id == idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id == idBoton);
        productosEnCarrito[index].cantidad++;
    } 
    
    actualizarNumerito();
    
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
    }
    
    


    function cargarF(productosElegidos) {
        contenedorProductos.innerHTML = "";
    
        productosElegidos.forEach(producto => {
            const div = document.createElement("div");
            div.classList.add("producto");
            div.innerHTML = `
                <div class="contenedor-de-imagen"> 
                    <img class="producto-imagen" src="${producto.image}" alt="${producto.title}">
                </div>
                <div class="producto-detalles">
                    <h3 class="producto-titulo">${producto.title}</h3>
                    <div class="linea-precio-ranking">
                        <p class="producto-precio">$${producto.price}</p>
                        <p class="producto-rating"> Ranking: ${producto.rating.rate}</p>
                    </div>
                    <div class= botonesProductos>
                    <button class="producto-agregar" id="${producto.id}">Agregar</button>
                    <button class="producto-favorito" id="${producto.id}">Favorito</button> </div>
                </div>
            `;
            contenedorProductos.append(div);
        });
    
        actualizarBotonesAgregar();
    }