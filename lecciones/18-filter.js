// Filtrar arreglos
// filter crea otro arreglo con los elementos que cumplen una condición.

const personas = [
  { nombre: 'Ivan', altura: 1.82 },
  { nombre: 'Martín', altura: 1.85 },
  { nombre: 'Vicky', altura: 1.56 },
  { nombre: 'Darío', altura: 1.71 },
];

const esAlta = ({ altura }) => altura >= 1.8;

const altas = personas.filter(esAlta);
const bajas = personas.filter((persona) => !esAlta(persona));

console.log('Altas:', altas);
console.log('Bajas:', bajas);
console.log('El original sigue completo:', personas.length);
