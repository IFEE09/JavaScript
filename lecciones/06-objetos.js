// Objetos
// Un objeto reúne datos relacionados bajo un solo nombre.

const ivan = { nombre: 'Ivan', apellido: 'Espadas', edad: 28 };
const dario = { nombre: 'Darío', apellido: 'Escalante', edad: 27 };

function imprimirEnMayusculas(persona) {
  console.log(persona.nombre.toUpperCase());
}

imprimirEnMayusculas(ivan);
imprimirEnMayusculas(dario);

ivan.ciudad = 'Mérida'; // Se pueden agregar propiedades después.
console.log(ivan);
