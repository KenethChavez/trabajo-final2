class datos{
    constructor(nombre, apellido, correo, comentario){
        this.nombre = nombre;
        this.apellido = apellido;
        this.correo = correo;
        this.comentario = comentario;
    }
    mostrarHtml(){
        return `<div class="datos">
        <h2>${this.nombre} ${this.apellido}</h2>
        <p><strong>Correo::</strong> ${this.correo}</p>
        <p><strong>Comentario:</strong> ${this.comentario}</p>
        </div>`;
    }  
}
class ingresoDatos{
    constructor(){
        this.datos = [];
    }
    agregarDatos(datos){
        this.datos.push(datos);
        this.mostrarDatos();
    }
    mostrarDatos(){
        const contenedor = document.getElementById("datos");
        contenedor.innerHTML = this.datos.map(p => p.mostrarHtml()).join('');
    }
}
const miIngresoDatos = new ingresoDatos();
document.getElementById("formDatos").addEventListener("submit", function(e){
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const correo = document.getElementById("correo").value;
    const comentario = document.getElementById("comentario").value;

    const nuevoDato = new datos(nombre, apellido, correo, comentario);
    miIngresoDatos.agregarDatos(nuevoDato);

    document.getElementById("formDatos").reset();
});