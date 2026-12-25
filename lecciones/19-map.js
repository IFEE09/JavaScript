// Transformar arreglos
// map crea otro arreglo aplicando una función a cada elemento.

const personas = [
  { nombre: 'Ivan', altura: 1.82 },
  { nombre: 'Vicky', altura: 1.56 },
];

const enCentimetros = personas.map((persona) => ({
  ...persona, // Copia lo demás para no cambiar el original.
  altura: Math.round(persona.altura * 100),
}));

console.log(enCentimetros);
console.log('Original:', personas[0].altura);

console.log([1, 2, 3, 4, 5].map((numero) => numero * 2));
