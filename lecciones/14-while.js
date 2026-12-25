// Ciclo while
// Repite mientras la condición se cumpla, sin saber cuántas vueltas serán.

const CAMBIO_DE_PESO = 0.2;
const ivan = { nombre: 'Ivan', peso: 75 };
const META = ivan.peso - 3;

const comeMucho = () => Math.random() < 0.3;
const haceDeporte = () => Math.random() < 0.4;

let dias = 0;

while (ivan.peso > META) {
  if (comeMucho()) ivan.peso += CAMBIO_DE_PESO;
  if (haceDeporte()) ivan.peso -= CAMBIO_DE_PESO;
  dias += 1;
}

console.log(`Pasaron ${dias} días para que ${ivan.nombre} llegara a ${ivan.peso.toFixed(1)} kg`);
