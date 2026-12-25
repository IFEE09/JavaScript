// Clases
// La forma actual de escribir lo de las tres lecciones anteriores. Además, funciones como parámetro.

class Persona {
  constructor(nombre) {
    this.nombre = nombre;
  }

  presentacion() {
    return `Hola, me llamo ${this.nombre}`;
  }

  saludar(responder) {
    console.log(this.presentacion());
    responder?.(this); // Solo si se pasó una función.
  }
}

class Desarrollador extends Persona {
  presentacion() {
    return `${super.presentacion()} y programo`;
  }
}

function responder(persona) {
  const extra = persona instanceof Desarrollador ? ' ¡Qué bien, programas!' : '';
  console.log(`Buen día, ${persona.nombre}.${extra}`);
}

new Persona('Juan').saludar();
new Desarrollador('Ivan').saludar(responder);
