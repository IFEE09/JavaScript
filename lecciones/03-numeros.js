// Números
// Operaciones, decimales y conversión de texto a número.

let peso = 100;
peso += 1; // Lo mismo que: peso = peso + 1
peso -= 3;
console.log('Peso:', peso);

// Los decimales se guardan de forma aproximada.
const precioDelVino = 200.3;
console.log('Sin redondear:', precioDelVino * 3);

const total = Math.round(precioDelVino * 3 * 100) / 100;
console.log('Redondeado:', total);
console.log('Siempre con 2 decimales:', total.toFixed(2)); // toFixed devuelve un texto.

console.log('De texto a número:', Number('600.90') + 1);
console.log('Solo la parte entera:', Number.parseInt('600.90', 10));

const pizza = 8;
const personas = 3;
console.log(`Tocan ${Math.floor(pizza / personas)} rebanadas y sobran ${pizza % personas}`);
