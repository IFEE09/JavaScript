// Devolver valores
// return entrega un resultado que otras partes del programa pueden usar.

const MAYORIA_DE_EDAD = 18;

function esMayorDeEdad(persona) {
  return persona.edad >= MAYORIA_DE_EDAD;
}

function describir(persona) {
  if (esMayorDeEdad(persona)) {
    return `${persona.nombre} es mayor de edad`;
  }
  return `${persona.nombre} es menor de edad`;
}

console.log(describir({ nombre: 'Juan José', edad: 1 }));
console.log(describir({ nombre: 'Ivan Farid', edad: 28 }));
