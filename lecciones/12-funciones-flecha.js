// Funciones flecha
// Una forma corta de escribir funciones, muy usada para pasarlas a otras.

const MAYORIA_DE_EDAD = 18;

// Las tres hacen lo mismo.
const esMayor1 = function (persona) {
  return persona.edad >= MAYORIA_DE_EDAD;
};
const esMayor2 = (persona) => persona.edad >= MAYORIA_DE_EDAD;
const esMayor3 = ({ edad }) => edad >= MAYORIA_DE_EDAD;

const juan = { nombre: 'Juan José', edad: 1 };
console.log(esMayor1(juan), esMayor2(juan), esMayor3(juan));

const permitirAcceso = (persona) => {
  const resultado = esMayor3(persona) ? 'concedido' : 'denegado';
  console.log(`Acceso ${resultado} a ${persona.nombre}`);
};

permitirAcceso({ nombre: 'Ivan Farid', edad: 28 });
permitirAcceso(juan);
