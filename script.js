// Definición de la Clase Libro
class Libro {
    constructor(titulo, autor, estado) {
        this.titulo = titulo;
        this.autor = autor;
        this.estado = estado;
    }

    mostrarInfo() {
        console.log(`El libro "${this.titulo}" de ${this.autor} se encuentra ${this.estado}.`);
    }
}

// Inicialización del Programa
const inventario = [];

// Carga Interactiva de Libros
let agregarOtro = true;

do {
    // Solicitar datos al usuario
    const titulo = prompt("Ingrese el título del libro:");
    const autor = prompt("Ingrese el autor del libro:");
    const estado = prompt("Ingrese el estado del libro (Disponible/Prestado):");

    // Instanciar y agregar al inventario
    const nuevoLibro = new Libro(titulo, autor, estado);
    inventario.push(nuevoLibro);

    // Preguntar si desea continuar
    agregarOtro = confirm("¿Desea agregar otro libro?");

} while (agregarOtro);

// Mostrar el Inventario Completo
console.log("--- Inventario de la Biblioteca ---");

for (const libro of inventario) {
    libro.mostrarInfo();
}

// Notificación final al usuario
alert("Programa finalizado. Abre la consola (F12) para ver el inventario.");
