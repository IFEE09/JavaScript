/* Web Worker: recibe código, lo corre y manda de regreso cada console.log. */

const MAXIMO_DE_LINEAS = 500;
const ANCHO = 80;
let total = 0;

/** Muestra los valores igual que la consola de Node: textos con comillas solo dentro de objetos. */
const mostrar = (valor, nivel = 0) => {
  if (typeof valor === 'string') return nivel === 0 ? valor : `'${valor}'`;
  if (typeof valor === 'function') return `[Function: ${valor.name || 'anónima'}]`;
  if (valor === null || typeof valor !== 'object') return String(valor);
  if (valor instanceof Error) return `${valor.name}: ${valor.message}`;
  if (nivel > 3) return '[Object]';

  const esArreglo = Array.isArray(valor);
  const partes = esArreglo
    ? valor.map((elemento) => mostrar(elemento, nivel + 1))
    : Object.entries(valor).map(([clave, dato]) => `${clave}: ${mostrar(dato, nivel + 1)}`);
  const [abre, cierra] = esArreglo ? ['[', ']'] : ['{', '}'];
  if (partes.length === 0) return abre + cierra;

  const largo = partes.reduce((suma, parte) => suma + parte.length, 2 * partes.length + 11 + nivel * 2);
  if (largo <= ANCHO && !partes.some((parte) => parte.includes('\n'))) return `${abre} ${partes.join(', ')} ${cierra}`;
  const sangria = '  '.repeat(nivel);
  return `${abre}\n${partes.map((parte) => `${sangria}  ${parte}`).join(',\n')}\n${sangria}${cierra}`;
};

console.log = (...valores) => {
  total += 1;
  if (total > MAXIMO_DE_LINEAS) throw new RangeError(`Se mostraron más de ${MAXIMO_DE_LINEAS} líneas`);
  self.postMessage({ linea: valores.map((valor) => mostrar(valor)).join(' ') });
};

self.onmessage = ({ data: codigo }) => {
  try {
    new Function(`'use strict';\n${codigo}`)();
    self.postMessage({ error: null });
  } catch (error) {
    self.postMessage({ error: error instanceof Error ? `${error.name}: ${error.message}` : String(error) });
  }
};
