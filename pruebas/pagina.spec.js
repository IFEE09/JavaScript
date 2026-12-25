import { execFileSync } from 'node:child_process';
import { expect, test } from '@playwright/test';
import lecciones from '../lecciones/indice.js';

const CON_AZAR = ['13-for', '14-while', '15-do-while'];
const consola = (page) => page.locator('#consola');
const escribir = async (page, codigo) => {
  await page.getByLabel('Código', { exact: true }).fill(codigo);
  await page.getByRole('button', { name: 'Ejecutar' }).click();
};

test('cada lección muestra en la página lo mismo que en Node', async ({ page }) => {
  await page.goto('');
  for (const { archivo, titulo } of lecciones) {
    await page.evaluate((hash) => { location.hash = hash; }, archivo);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(titulo);
    if (CON_AZAR.includes(archivo)) {
      await expect(consola(page)).toHaveText(/kg|llovía/);
    } else {
      const enNode = execFileSync(process.execPath, [`lecciones/${archivo}.js`], { encoding: 'utf8' }).trimEnd();
      await expect.poll(() => consola(page).textContent()).toBe(enNode);
    }
  }
});

test('se puede cambiar el código, ejecutarlo y restaurarlo', async ({ page }) => {
  await page.goto('');
  await expect(consola(page)).toContainText('Hola, soy Ivan Farid');
  await escribir(page, "console.log('uno', [1, 'dos'], { tres: 3 })");
  await expect(consola(page)).toHaveText("uno [ 1, 'dos' ] { tres: 3 }");
  await page.getByRole('button', { name: 'Restaurar' }).click();
  await expect(consola(page)).toContainText('Hola, soy Ivan Farid');
});

test('explica los errores y no se traba con un ciclo infinito', async ({ page }) => {
  await page.goto('');
  await expect(consola(page)).toContainText('Hola');
  await escribir(page, "console.log('antes'); noExiste();");
  await expect(consola(page)).toHaveText(/antes\s+ReferenceError: noExiste is not defined/);
  await escribir(page, 'const a = ;');
  await expect(consola(page)).toContainText('SyntaxError');
  await escribir(page, 'while (true) {}');
  await expect(consola(page)).toContainText('tardó demasiado');
  await escribir(page, "while (true) console.log('x')");
  await expect(consola(page)).toContainText('más de 500 líneas');
  await escribir(page, '1 + 1');
  await expect(consola(page)).toHaveText('El código corrió sin mostrar nada.');
});

test('se avanza con los enlaces y la dirección abre la lección', async ({ page, isMobile }) => {
  await page.goto('#23-herencia');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Herencia con prototipos');
  await page.getByRole('link', { name: 'Siguiente: Clases' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Clases');
  await expect(page.locator('#siguiente')).toBeHidden();
  if (isMobile) await page.getByLabel('Lección', { exact: true }).selectOption('19-map');
  else await page.getByRole('link', { name: 'Transformar arreglos' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Transformar arreglos');
});

test('una dirección desconocida abre la primera lección y la página cabe a lo ancho', async ({ page }) => {
  await page.goto('#no-existe');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Variables');
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});
