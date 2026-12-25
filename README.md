# Introducción a JavaScript

24 lecciones cortas para empezar con **JavaScript**, en español. Cada una explica una sola idea con un ejemplo que puedes cambiar y ejecutar en la misma página. Sin frameworks ni dependencias.

**Tomar las lecciones:** https://ifee09.github.io/JavaScript/

![Lección con su código y su resultado](docs/captura-claro.png)

## Temario

| | Lecciones |
|---|---|
| **Lo básico** | [Variables](lecciones/01-variables.js) · [Textos](lecciones/02-strings.js) · [Números](lecciones/03-numeros.js) |
| **Funciones y objetos** | [Funciones](lecciones/04-funciones.js) · [Alcance](lecciones/05-alcance.js) · [Objetos](lecciones/06-objetos.js) · [Desestructurar](lecciones/07-desestructurar.js) · [Copias y referencias](lecciones/08-parametros.js) |
| **Decisiones** | [Comparaciones](lecciones/09-comparaciones.js) · [Condicionales](lecciones/10-condicionales.js) · [Devolver valores](lecciones/11-return.js) · [Funciones flecha](lecciones/12-funciones-flecha.js) |
| **Ciclos** | [for](lecciones/13-for.js) · [while](lecciones/14-while.js) · [do while](lecciones/15-do-while.js) · [switch](lecciones/16-switch.js) |
| **Arreglos** | [Arreglos](lecciones/17-arreglos.js) · [filter](lecciones/18-filter.js) · [map](lecciones/19-map.js) · [reduce](lecciones/20-reduce.js) |
| **Prototipos y clases** | [Prototipos](lecciones/21-prototipos.js) · [Ampliar un prototipo](lecciones/22-ampliar-prototipos.js) · [Herencia](lecciones/23-herencia.js) · [Clases](lecciones/24-clases.js) |

¿Ya las terminaste? Sigue con [ECMAScript, versión por versión](https://github.com/IFEE09/ecmascript6-).

| Modo oscuro | Celular |
|---|---|
| ![Modo oscuro](docs/captura-oscuro.png) | ![Celular](docs/captura-celular.png) |

## Correrlas en local

```bash
git clone https://github.com/IFEE09/JavaScript.git
cd JavaScript
python3 -m http.server 8000      # http://localhost:8000
node lecciones/01-variables.js   # o una por una, en la terminal
```

## Cómo está hecho

```
lecciones/            Un archivo por lección; las dos primeras líneas son su título y explicación
  indice.js           Orden del temario
js/app.js             Navegación, editor y resultado
js/ejecutor.js        Corre el código aparte y lo detiene si tarda más de 2 segundos
js/trabajador.js      Web Worker que captura cada console.log
js/colorear.js        Colores del código
pruebas/              Pruebas de las lecciones (Node) y de la página (Playwright)
```

El código se ejecuta en un **Web Worker**: no puede tocar la página, y un ciclo infinito no traba el navegador.

Para agregar una lección, crea su archivo en `lecciones/` y ponla en `indice.js`.

## Pruebas

```bash
npm install && npx playwright install chromium
npm test
```

Comprueban que cada lección dé el resultado esperado, y que la página muestre exactamente lo mismo que Node.
