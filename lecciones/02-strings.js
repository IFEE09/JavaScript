// Textos (strings)
// Un texto trae funciones para transformarlo y consultarlo. Ninguna cambia el original.

const nombre = 'Ivan';
const apellido = 'Espadas';

console.log(nombre.toUpperCase());
console.log(apellido.toLowerCase());
console.log('Letras del nombre:', nombre.length);

// Las posiciones empiezan en 0; at(-1) es la última.
console.log('Primera letra:', nombre.at(0));
console.log('Última letra:', nombre.at(-1));
console.log('De la posición 1 a la 2:', nombre.slice(1, 3));

// Dos formas de unir textos. La segunda se lee mejor.
console.log(nombre + ' ' + apellido);
console.log(`${nombre} ${apellido.toUpperCase()}`);
