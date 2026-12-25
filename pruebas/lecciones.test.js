import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import lecciones from '../lecciones/indice.js';

const correr = (archivo) => execFileSync(process.execPath, [`lecciones/${archivo}.js`], { encoding: 'utf8' }).trim();

test('el índice coincide con los archivos y sus títulos', () => {
  const archivos = readdirSync('lecciones').filter((nombre) => nombre !== 'indice.js').map((nombre) => nombre.replace('.js', ''));
  assert.deepEqual(lecciones.map(({ archivo }) => archivo), archivos.toSorted());
  for (const { archivo, titulo } of lecciones) {
    const [primera, segunda] = readFileSync(`lecciones/${archivo}.js`, 'utf8').split('\n');
    assert.equal(primera, `// ${titulo}`);
    assert.match(segunda, /^\/\/ .+\.$/);
  }
});

const esperado = {
  '01-variables': /ahora tengo 29$/,
  '02-strings': /Última letra: n\n.*: va\nIvan Espadas\nIvan ESPADAS$/,
  '03-numeros': /Redondeado: 600\.9\n.*600\.90\n.*601\.9\n.*600\nTocan 2 rebanadas y sobran 2$/,
  '04-funciones': /Eric tiene 24 años$/,
  '05-alcance': /Dentro: IVAN FARID\nAfuera: Ivan$/,
  '06-objetos': /ciudad: 'Mérida'/,
  '07-desestructurar': /de México\nHola, Jessica de Perú\n10 20\n\[ 30, 40, 50 \]$/,
  '08-parametros': /sigue en 28\n.*cambió a 29\n.*tiene 30 y el original 29$/,
  '09-comparaciones': /x == y: true\nx === y: false\n.*otro: false\n.*elMismo: true/,
  '10-condicionales': /Es ingeniero\nNo es cocinero\nEs guitarrista$/,
  '11-return': /Juan José es menor de edad\nIvan Farid es mayor de edad$/,
  '12-funciones-flecha': /false false false\n.*concedido.*\n.*denegado/,
  '13-for': /pesa \d+\.\d kg$/,
  '14-while': /^Al inicio|^Pasaron \d+ días para que Ivan llegara a 7[12]\.\d kg$/,
  '15-do-while': /llovía (1 vez|\d+ veces)$/,
  '16-switch': /signo de fuego\ncáncer: signo de agua\ndragón: no es/,
  '17-arreglos': /hay: 3\n.*1\.82\n(.*\n){3}Paula mide 1\.76 m$/,
  '18-filter': /Altas: \[.*Martín.*\]\nBajas: \[.*Vicky.*\]\n.*4$/s,
  '19-map': /altura: 182.*Original: 1\.82\n\[ 2, 4, 6, 8, 10 \]$/s,
  '20-reduce': /tienen 1050 libros\n.*son 1050$/,
  '21-prototipos': /mismo método: true$/,
  '22-ampliar-prototipos': /esAlta\(\): true$/,
  '23-herencia': /Ivan y programo en JavaScript\n.*true$/,
  '24-clases': /Juan\nHola, me llamo Ivan y programo\nBuen día, Ivan\. ¡Qué bien/,
};

for (const { archivo, titulo } of lecciones) {
  test(`${archivo}: ${titulo}`, () => assert.match(correr(archivo), esperado[archivo]));
}
