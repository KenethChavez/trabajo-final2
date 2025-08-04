class Producto {
    constructor(nombre, precio, imagen) {
        this.nombre = nombre;
        this.precio = precio;
        this.imagen = imagen;
    }
    mostrarHtml() {
        return `<div class="producto">
            <img src="${this.imagen}" alt="${this.nombre}" width="150px" />
            <h2>${this.nombre}</h2>
            <p><strong>Precio:</strong> Q${this.precio}</p>
        </div>`;
    }
}

class Tienda {
    constructor(){
        this.productos = [];
    }

    agregarProducto(producto) {
        this.productos.push(producto);
        this.mostrarCatalogo();
    }

    mostrarCatalogo(){
        const contenedor = document.getElementById("catalogo");
        contenedor.innerHTML = this.productos.map(p => p.mostrarHtml()).join('');
    }
}

// ✅ Crear instancia
const miTienda = new Tienda();

// ✅ Event listener
document.getElementById("formProducto").addEventListener("submit", function(e){
    e.preventDefault(); 

    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const imagen = document.getElementById("imagen").value; 

    // ✅ Arreglar: eliminar "descripcion"
    const nuevoProducto = new Producto(nombre, precio, imagen);
    
    miTienda.agregarProducto(nuevoProducto);
    document.getElementById("formProducto").reset();
});
