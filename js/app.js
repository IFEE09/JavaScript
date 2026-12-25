import lecciones from '../lecciones/indice.js';
import { colorear } from './colorear.js';
import { ejecutar } from './ejecutor.js';

const $ = (id) => document.getElementById(id);
const editor = $('codigo');
const consola = $('consola');
let original = '';
let turno = 0;

const posicion = () => Math.max(0, lecciones.findIndex(({ archivo }) => `#${archivo}` === location.hash));

/** Las dos primeras líneas de cada archivo son el título y la explicación. */
const separar = (texto) => {
  const [, explicacion, ...codigo] = texto.split('\n');
  return { explicacion: explicacion.replace(/^\/\/ /, ''), codigo: codigo.join('\n').trim() };
};

const pintarCodigo = () => {
  colorear($('colores'), editor.value);
  // El área crece con el código: solo hay una barra de desplazamiento, la de la página.
  editor.rows = editor.value.split('\n').length;
  $('restaurar').disabled = editor.value === original;
};

const correr = async () => {
  const miTurno = ++turno;
  $('ejecutar').disabled = true;
  const { lineas, error } = await ejecutar(editor.value);
  if (miTurno !== turno) return; // Ya se cambió de lección.
  consola.textContent = lineas.join('\n') || (error ? '' : 'El código corrió sin mostrar nada.');
  if (error) {
    const aviso = document.createElement('span');
    aviso.className = 'consola__error';
    aviso.textContent = `${lineas.length ? '\n' : ''}${error}`;
    consola.append(aviso);
  }
  $('ejecutar').disabled = false;
};

const enlazar = (enlace, leccion, texto) => {
  enlace.hidden = !leccion;
  if (!leccion) return;
  enlace.href = `#${leccion.archivo}`;
  enlace.textContent = `${texto} ${leccion.titulo}`;
};

const abrir = async ({ enfocar = false } = {}) => {
  const i = posicion();
  const { archivo, titulo } = lecciones[i];
  turno++;

  const respuesta = await fetch(`lecciones/${archivo}.js`);
  if (i !== posicion()) return;
  if (!respuesta.ok) {
    $('titulo').textContent = 'No pudimos cargar la lección';
    return;
  }
  const { explicacion, codigo } = separar(await respuesta.text());
  if (i !== posicion()) return;

  original = codigo;
  editor.value = codigo;
  document.title = i === 0 ? 'Introducción a JavaScript' : `${titulo} · Introducción a JavaScript`;
  $('numero').textContent = `Lección ${i + 1} de ${lecciones.length}`;
  $('titulo').textContent = titulo;
  $('explicacion').textContent = explicacion;
  $('selector').selectedIndex = i;
  document.querySelectorAll('#lista a').forEach((enlace, n) => {
    if (n === i) enlace.setAttribute('aria-current', 'page');
    else enlace.removeAttribute('aria-current');
  });
  enlazar($('anterior'), lecciones[i - 1], '←');
  enlazar($('siguiente'), lecciones[i + 1], 'Siguiente:');
  pintarCodigo();
  if (enfocar) {
    window.scrollTo(0, 0);
    $('titulo').focus({ preventScroll: true });
  }
  await correr();
};

lecciones.forEach(({ archivo, titulo }, i) => {
  const enlace = Object.assign(document.createElement('a'), { href: `#${archivo}`, textContent: titulo });
  const elemento = document.createElement('li');
  elemento.append(enlace);
  $('lista').append(elemento);
  $('selector').add(new Option(`${i + 1}. ${titulo}`, archivo));
});

$('selector').addEventListener('change', ({ target }) => { location.hash = target.value; });
$('ejecutar').addEventListener('click', correr);
$('restaurar').addEventListener('click', () => {
  editor.value = original;
  pintarCodigo();
  correr();
});
editor.addEventListener('input', pintarCodigo);
editor.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter' && (evento.ctrlKey || evento.metaKey)) {
    evento.preventDefault();
    correr();
  }
});
window.addEventListener('hashchange', () => abrir({ enfocar: true }));
abrir();
