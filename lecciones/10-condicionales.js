// Condicionales
// if ejecuta código solo cuando la condición se cumple.

const ivan = { nombre: 'Ivan Farid', edad: 28, ingeniero: true, cocinero: false, guitarrista: true };

if (ivan.edad >= 18) {
  console.log(`${ivan.nombre} es mayor de edad`);
} else {
  console.log(`${ivan.nombre} es menor de edad`);
}

function imprimirProfesiones(persona) {
  for (const profesion of ['ingeniero', 'cocinero', 'guitarrista']) {
    // Condicional corto: condición ? si se cumple : si no.
    console.log(persona[profesion] ? `Es ${profesion}` : `No es ${profesion}`);
  }
}

imprimirProfesiones(ivan);
