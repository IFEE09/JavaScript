// Prototipos
// Una función constructora crea objetos parecidos; el prototipo guarda sus métodos compartidos.

function Persona(nombre, altura) {
  this.nombre = nombre;
  this.altura = altura;
}

Persona.prototype.saludar = function () {
  console.log(`Hola, me llamo ${this.nombre}`);
};

const ivan = new Persona('Ivan', 1.82);
const erika = new Persona('Erika', 1.77);

ivan.saludar();
erika.saludar();
console.log('Comparten el mismo método:', ivan.saludar === erika.saludar);
