const LIMITE_MS = 2000;

/**
 * Corre el código en un Web Worker: no toca la página y, si un ciclo no termina, se puede detener.
 * Devuelve lo que se mostró con console.log y el error, si hubo.
 */
export const ejecutar = (codigo) => new Promise((resolver) => {
  const lineas = [];
  const trabajador = new Worker(new URL('./trabajador.js', import.meta.url));

  const terminar = (error = null) => {
    clearTimeout(reloj);
    trabajador.terminate();
    resolver({ lineas, error });
  };
  const reloj = setTimeout(() => terminar('El código tardó demasiado y se detuvo. ¿Hay un ciclo que nunca termina?'), LIMITE_MS);

  trabajador.onmessage = ({ data }) => {
    if ('linea' in data) lineas.push(data.linea);
    else terminar(data.error);
  };
  trabajador.onerror = (evento) => {
    evento.preventDefault();
    terminar(evento.message);
  };
  trabajador.postMessage(codigo);
});
