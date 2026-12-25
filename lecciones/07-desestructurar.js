// Desestructurar
// Saca varios valores de un objeto o arreglo en una sola línea.

const ivan = { nombre: 'Ivan', apellido: 'Espadas', edad: 28 };

const { nombre, edad } = ivan;
console.log(`${nombre} tiene ${edad} años`);

// También en los parámetros: la función toma solo lo que necesita.
function saludar({ nombre, pais = 'México' }) {
  console.log(`Hola, ${nombre} de ${pais}`);
}
saludar(ivan);
saludar({ nombre: 'Jessica', pais: 'Perú' });

const [primero, segundo, ...resto] = [10, 20, 30, 40, 50];
console.log(primero, segundo);
console.log(resto);
