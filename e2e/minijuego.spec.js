import { expect, test } from "@playwright/test";

const CORTAS = ["PlayStation", "Por mi cuenta", "Acción", "Un desafío", "Unas semanas", "Fantasía", "Hasta US$ 40"];
const LARGAS = ["Subir de nivel", "Ciencia ficción", "Desde 2022", "Pensar mucho"];
const CORTA = "playstation-solo-accion-desafio-semanas-fantasia-hasta40";
const LARGA = `${CORTA}-nivel-ciencia-nuevo-pensar`;

const respuesta = (page, nombre) => page.locator(".opcion", { hasText: nombre });
const aceptar = (page) => page.getByRole("button", { name: "Aceptar" });

const conRespuestas = (respuestas) => (url) => url.searchParams.get("respuestas") === respuestas;

const caminarHastaPisar = (page, teclas) =>
  expect(async () => {
    for (const tecla of teclas) await page.keyboard.press(tecla, { delay: 60 });
    await expect(page.locator(".opcion[aria-current=true]")).toHaveCount(1, { timeout: 50 });
  }).toPass({ intervals: [0], timeout: 15000 });

const responder = async (page, respuestas, { desde = 1, total }) => {
  for (const [i, nombre] of respuestas.entries()) {
    await expect(page.getByText(`Pregunta ${desde + i} de ${total}`)).toBeVisible();
    await respuesta(page, nombre).click();
  }
};

let errores;

test.beforeEach(({ page }) => {
  errores = [];
  page.on("pageerror", ({ message }) => errores.push(message));
});

test.afterEach(() => expect(errores).toEqual([]));

test("una partida corta termina en una recomendación y puede seguir en la larga", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await page.getByRole("link", { name: "Empezar a jugar" }).click();

  await respuesta(page, "Modo corto").click();
  await responder(page, CORTAS, { total: 7 });
  await page.waitForURL(conRespuestas(CORTA));
  await page.locator(".opcion").click();

  await expect(page.getByText("El mago te recomienda")).toBeVisible();
  await page.getByRole("button", { name: "Agregar al carrito" }).click();
  await expect(page.getByRole("link", { name: /carrito/i }).first()).toContainText("1");

  await page.getByRole("button", { name: "Seguir con 4 preguntas más y ver el mapa" }).click();
  await responder(page, LARGAS, { desde: 8, total: 11 });
  await page.waitForURL(conRespuestas(LARGA));
  await page.locator(".opcion").click();
  await expect(page.getByText(/^Con siete respuestas/)).toBeVisible();
});

test("Aceptar se habilita solo sobre una respuesta", async ({ page }) => {
  await page.goto("jugar?modo=corto");
  await expect(respuesta(page, "PC")).toBeVisible();
  await expect(aceptar(page)).toBeDisabled();

  await caminarHastaPisar(page, ["ArrowUp", "ArrowLeft"]);
  await expect(aceptar(page)).toBeEnabled();
  await aceptar(page).click();

  await expect(page.getByText("Pregunta 2 de 7")).toBeVisible();
  await expect(aceptar(page)).toBeDisabled();
});

test("Volver al principio permite cambiar de modo", async ({ page }) => {
  await page.goto("jugar?modo=largo");
  await expect(page.getByText("Pregunta 1 de 11")).toBeVisible();
  await page.getByRole("button", { name: "Volver", exact: true }).click();
  await expect(respuesta(page, "Modo corto")).toBeVisible();
});

test("el link largo abre su resultado", async ({ page }) => {
  await page.goto(`jugar?modo=largo&respuestas=${LARGA}`);
  await expect(page.getByText("El mago te recomienda")).toBeVisible();
  await expect(page.getByText(/^Con siete respuestas/)).toBeVisible();
  await expect(page.getByRole("button", { name: /Seguir con/ })).toHaveCount(0);
});

test.describe("encendido del mapa", () => {
  const titulo = (page, name) => page.getByRole("region", { name: "Mapa de juegos" }).getByRole("heading", { name });

  test.beforeEach(async ({ page }) => {
    await page.clock.install();
    await page.goto(`jugar?modo=largo&respuestas=${LARGA}`);
    await expect(titulo(page, "Armando tu cielo")).toBeVisible();
    await page.clock.pauseAt(Date.now() + 60_000);
  });

  test("suma las respuestas de a una cuando el cielo se ve", async ({ page }) => {
    const avanzarHasta = (elemento) =>
      expect(async () => {
        await page.clock.runFor(320);
        await expect(elemento).toBeVisible({ timeout: 250 });
      }).toPass({ intervals: [0] });

    await page.getByRole("button", { name: "Ver tu mapa de juegos" }).click();
    await avanzarHasta(page.getByText("¿Qué preferís evitar? Pensar mucho"));
    await expect(titulo(page, "Armando tu cielo")).toBeVisible();
    await avanzarHasta(titulo(page, "El Rayo Indomable"));
  });

  test("se puede saltar", async ({ page }) => {
    await page.getByRole("button", { name: "Saltar" }).click();
    await expect(titulo(page, "El Rayo Indomable")).toBeVisible();
    await expect(page.getByRole("list", { name: "Tu constelación" }).getByRole("button")).toHaveCount(3);
  });
});

test("el mapa muestra los juegos por género y enciende etiquetas", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(`jugar?modo=largo&respuestas=${LARGA}`);
  const mapa = page.getByRole("region", { name: "Mapa de juegos" });
  await expect(mapa.getByRole("heading", { name: "El Rayo Indomable" })).toBeVisible();
  await expect(mapa.getByRole("listitem").filter({ has: page.locator("h3") })).toHaveCount(15);
  await expect(mapa.locator(".estrella")).toHaveCount(65);

  await mapa.getByLabel("Qué estrellas brillan").selectOption("Explorar");
  await expect(mapa.getByRole("status")).toContainText("“Explorar”");

  await mapa.locator(".estrella").first().click();
  await expect(mapa.locator(".mapa_panel h3")).toHaveText("The Legend of Zelda: Tears of the Kingdom");
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(mapa.locator(".mapa_panel h3")).not.toHaveText("The Legend of Zelda: Tears of the Kingdom");
});

test("un link sin modo abre el resultado corto, sin mapa", async ({ page }) => {
  await page.goto(`jugar?respuestas=${CORTA}`);
  await expect(page.getByText("El mago te recomienda")).toBeVisible();
  await expect(page.getByRole("list", { name: "Juegos sugeridos" }).getByRole("button")).toHaveCount(3);

  await page.getByRole("button", { name: "Volver", exact: true }).click();
  await expect(page.getByText("Pregunta 7 de 7")).toBeVisible();
});
