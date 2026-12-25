// Herencia con prototipos
// Así se heredaba antes de las clases. Sirve para entender lo que class hace por dentro.

function Persona(nombre) {
  this.nombre = nombre;
}
Persona.prototype.saludar = function () {
  return `Hola, me llamo ${this.nombre}`;
};

function Desarrollador(nombre, lenguaje) {
  Persona.call(this, nombre); // Reutiliza el constructor del padre.
  this.lenguaje = lenguaje;
}
Desarrollador.prototype = Object.create(Persona.prototype);
Desarrollador.prototype.constructor = Desarrollador;

Desarrollador.prototype.saludar = function () {
  return `${Persona.prototype.saludar.call(this)} y programo en ${this.lenguaje}`;
};

const ivan = new Desarrollador('Ivan', 'JavaScript');
console.log(ivan.saludar());
console.log('¿También es Persona?', ivan instanceof Persona);
