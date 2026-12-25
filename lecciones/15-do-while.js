// Ciclo do while
// Como while, pero el código corre al menos una vez.

const llueve = () => Math.random() < 0.25;

let veces = 0;

do {
  veces += 1;
} while (!llueve());

console.log(`Fui a ver si llovía ${veces} ${veces === 1 ? 'vez' : 'veces'}`);
