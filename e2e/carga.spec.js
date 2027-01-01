import { expect, test } from "@playwright/test";

const retenerCatalogo = async (page) => {
  let soltar;
  const espera = new Promise((resolver) => {
    soltar = resolver;
  });
  await page.route(/juegos\.json/, async (ruta) => {
    await espera;
    await ruta.continue();
  });
  return soltar;
};

const visibles = (page, selector) =>
  page.locator(selector).evaluateAll((elementos) => elementos.filter((elemento) => elemento.checkVisibility()).length);

test("el catálogo muestra su forma mientras carga y respeta los filtros del link", async ({ page }) => {
  const soltar = await retenerCatalogo(page);
  await page.goto("?genero=Rol");

  await expect(page.getByRole("status").filter({ hasText: "Cargando juegos..." })).toHaveCount(1);
  await expect(page.locator(".tarjeta")).toHaveCount(12);
  await expect(page.getByLabel("Género")).toBeDisabled();
  const portadas = await visibles(page, ".banner_portadas > *");
  await page.getByLabel("Buscar").fill("persona");

  soltar();
  await expect(page.getByRole("status").filter({ hasText: /^\d+ juegos?$/ })).toBeVisible();
  await expect(page.locator(".esqueleto")).toHaveCount(0);
  await expect(page.getByLabel("Género")).toHaveValue("Rol");
  await expect(page.getByLabel("Buscar")).toHaveValue("persona");
  expect(await visibles(page, ".banner_portadas > *")).toBe(portadas);
});

test("se puede completar la compra mientras llega el catálogo", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("kitosgames:carrito", JSON.stringify([{ id: "celeste", cantidad: 2 }]))
  );
  const soltar = await retenerCatalogo(page);
  await page.goto("checkout");
  await page.getByLabel("Nombre").fill("Ana");
  await expect(page.getByRole("button", { name: "Cargando tu compra..." })).toBeDisabled();

  soltar();
  await expect(page.getByRole("button", { name: "Confirmar compra" })).toBeEnabled();
  await expect(page.getByLabel("Nombre")).toHaveValue("Ana");
  await expect(page.getByText("2 x Celeste")).toBeVisible();
});

test("el carrito vacío no espera al catálogo", async ({ page }) => {
  await retenerCatalogo(page);
  await page.goto("carrito");
  await expect(page.getByText("Tu carrito está vacío")).toBeVisible();
});

test("el minijuego se puede jugar mientras llega el catálogo", async ({ page }) => {
  const soltar = await retenerCatalogo(page);
  await page.goto("jugar");
  await expect(page.locator(".escena")).toBeVisible();

  await page.goto("jugar?respuestas=playstation-solo-accion-desafio-semanas-fantasia-hasta40");
  await expect(page.getByText("Buscando tu juego...")).toBeVisible();

  soltar();
  await expect(page.locator(".recomendacion_nombre")).toBeFocused();
  await expect(page.getByText("Buscando tu juego...")).toHaveCount(0);
});
