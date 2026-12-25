// Arreglos
// Una lista ordenada de valores. La primera posición es la 0.

const personas = [
  { nombre: 'Ivan', altura: 1.82 },
  { nombre: 'Martín', altura: 1.85 },
  { nombre: 'Vicky', altura: 1.56 },
];

console.log('Cuántas personas hay:', personas.length);
console.log('Altura de la primera:', personas[0].altura);

personas.push({ nombre: 'Paula', altura: 1.76 });

// for...of recorre los valores sin llevar la cuenta de la posición.
for (const persona of personas) {
  console.log(`${persona.nombre} mide ${persona.altura} m`);
}
