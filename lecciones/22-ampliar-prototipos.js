// Ampliar un prototipo
// Al agregar un método al prototipo, lo reciben también los objetos que ya existían.

function Persona(nombre, altura) {
  this.nombre = nombre;
  this.altura = altura;
}

const ivan = new Persona('Ivan', 1.82);

Persona.prototype.esAlta = function () {
  return this.altura >= 1.8;
};

console.log('ivan.esAlta():', ivan.esAlta());

// Con una función flecha no serviría: ahí this no es el objeto que llama al método.
