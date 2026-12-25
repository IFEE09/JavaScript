// Alcance de las variables
// Lo que se declara dentro de una función no existe afuera ni cambia lo de afuera.

const nombre = 'Ivan'; // Alcance global.

function enMayusculas(nombre) {
  // Este nombre es otro: vive solo dentro de la función.
  nombre = nombre.toUpperCase();
  return nombre;
}

console.log('Dentro:', enMayusculas('Ivan Farid'));
console.log('Afuera:', nombre);
