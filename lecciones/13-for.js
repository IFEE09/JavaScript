// Ciclo for
// Repite un número conocido de veces. Aquí, los 365 días de un año.

const CAMBIO_DE_PESO = 0.2;
const ivan = { nombre: 'Ivan', peso: 75 };

console.log(`Al inicio del año, ${ivan.nombre} pesa ${ivan.peso} kg`);

for (let dia = 1; dia <= 365; dia++) {
  const azar = Math.random(); // Un número entre 0 y 1.

  if (azar < 0.25) {
    ivan.peso += CAMBIO_DE_PESO; // 25 % de los días sube.
  } else if (azar < 0.5) {
    ivan.peso -= CAMBIO_DE_PESO; // Otro 25 % baja.
  }
}

console.log(`Al final del año pesa ${ivan.peso.toFixed(1)} kg`);
