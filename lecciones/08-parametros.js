// Parámetros: copias y referencias
// Una función recibe una copia de los números y textos, pero el mismo objeto original.

const ivan = { nombre: 'Ivan', edad: 28 };

function cumplirAnios(edad) {
  edad += 1; // Cambia la copia.
  return edad;
}

function cumplirAniosCambiando(persona) {
  persona.edad += 1; // Cambia el objeto original.
}

function cumplirAniosCopiando(persona) {
  return { ...persona, edad: persona.edad + 1 }; // Crea otro objeto.
}

console.log(cumplirAnios(ivan.edad), '→ el original sigue en', ivan.edad);

cumplirAniosCambiando(ivan);
console.log('El original cambió a', ivan.edad);

const mayor = cumplirAniosCopiando(ivan);
console.log('La copia tiene', mayor.edad, 'y el original', ivan.edad);
