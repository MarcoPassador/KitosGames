import { expect, test } from "@playwright/test";

const RESPUESTAS = ["PlayStation", "Por mi cuenta", "Acción", "Un desafío", "Unas semanas", "Fantasía", "Hasta $5.000"];
const COMPLETA = "playstation-solo-accion-desafio-semanas-fantasia-hasta5000";

const respuesta = (page, nombre) => page.locator(".opcion", { hasText: nombre });
const aceptar = (page) => page.getByRole("button", { name: "Aceptar" });

const conRespuestas = (respuestas) => (url) => url.searchParams.get("respuestas") === respuestas;

const caminarHastaPisar = (page, teclas) =>
  expect(async () => {
    for (const tecla of teclas) await page.keyboard.press(tecla, { delay: 60 });
    await expect(page.locator(".opcion[aria-current=true]")).toHaveCount(1, { timeout: 50 });
  }).toPass({ intervals: [0], timeout: 15000 });

let errores;

test.beforeEach(({ page }) => {
  errores = [];
  page.on("pageerror", ({ message }) => errores.push(message));
});

test.afterEach(() => expect(errores).toEqual([]));

test("una partida completa termina en una recomendación", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await page.getByRole("link", { name: "Empezar a jugar" }).click();

  for (const [i, nombre] of RESPUESTAS.entries()) {
    await expect(page.getByText(`Pregunta ${i + 1} de ${RESPUESTAS.length}`)).toBeVisible();
    await respuesta(page, nombre).click();
  }
  await page.waitForURL(conRespuestas(COMPLETA));
  await page.locator(".opcion").click();

  await expect(page.getByText("El mago te recomienda")).toBeVisible();
  await page.getByRole("button", { name: "Agregar al carrito" }).click();
  await expect(page.getByRole("link", { name: /carrito/i }).first()).toContainText("1");
});

test("Aceptar se habilita solo sobre una respuesta", async ({ page }) => {
  await page.goto("jugar");
  await expect(respuesta(page, "PC")).toBeVisible();
  await expect(aceptar(page)).toBeDisabled();

  await caminarHastaPisar(page, ["ArrowUp", "ArrowLeft"]);
  await expect(aceptar(page)).toBeEnabled();
  await aceptar(page).click();

  await expect(page.getByText("Pregunta 2 de 7")).toBeVisible();
  await expect(aceptar(page)).toBeDisabled();
});

test("el link compartido abre el resultado", async ({ page }) => {
  await page.goto(`jugar?respuestas=${COMPLETA}`);
  await expect(page.getByText("El mago te recomienda")).toBeVisible();
  await expect(page.getByRole("list", { name: "Juegos sugeridos" }).getByRole("button")).toHaveCount(3);

  await page.getByRole("button", { name: "Volver", exact: true }).click();
  await expect(page.getByText("Pregunta 7 de 7")).toBeVisible();
});
