// Comparaciones
// Usa siempre ===: compara el valor y también el tipo.

const x = 4;
const y = '4';

console.log('x == y:', x == y); // Convierte el texto a número antes de comparar.
console.log('x === y:', x === y);

// Dos objetos iguales por dentro siguen siendo dos objetos distintos.
const ivan = { nombre: 'Ivan' };
const otro = { nombre: 'Ivan' };
const elMismo = ivan;

console.log('ivan === otro:', ivan === otro);
console.log('ivan === elMismo:', ivan === elMismo);

elMismo.nombre = 'Ivan Farid';
console.log('Al cambiar uno, cambia el otro:', ivan.nombre);
