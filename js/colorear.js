const PIEZAS = new RegExp([
  /(?<comentario>\/\/.*|\/\*[\s\S]*?\*\/)/,
  /(?<texto>'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`)/,
  /(?<palabra>\b(?:const|let|var|function|return|if|else|for|of|in|while|do|switch|case|default|break|new|class|extends|constructor|super|this|instanceof|typeof|delete|try|catch|finally|throw|async|await|true|false|null|undefined)\b)/,
  /(?<numero>\b\d[\d_]*(?:\.\d+)?\b)/,
].map(({ source }) => source).join('|'), 'g');

/** Escribe el código en el elemento, con un <span> por cada pieza de color. */
export const colorear = (elemento, codigo) => {
  const nodos = [];
  let fin = 0;
  for (const pieza of codigo.matchAll(PIEZAS)) {
    const span = document.createElement('span');
    span.className = Object.keys(pieza.groups).find((tipo) => pieza.groups[tipo] !== undefined);
    span.textContent = pieza[0];
    nodos.push(codigo.slice(fin, pieza.index), span);
    fin = pieza.index + pieza[0].length;
  }
  elemento.replaceChildren(...nodos, `${codigo.slice(fin)}\n`);
};
