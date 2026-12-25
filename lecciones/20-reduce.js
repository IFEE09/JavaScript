// Reducir arreglos
// reduce combina todos los elementos en un solo resultado.

const personas = [
  { nombre: 'Ivan', libros: 500 },
  { nombre: 'Martín', libros: 250 },
  { nombre: 'Vicky', libros: 300 },
];

// Con un ciclo:
let acumulado = 0;
for (const { libros } of personas) {
  acumulado += libros;
}
console.log(`En total tienen ${acumulado} libros`);

// Con reduce: (lo que llevo, el elemento actual) => lo nuevo que llevo. Empieza en 0.
const total = personas.reduce((suma, { libros }) => suma + libros, 0);
console.log(`Con reduce también son ${total}`);
