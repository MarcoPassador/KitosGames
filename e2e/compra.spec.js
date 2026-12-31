import { expect, test } from "@playwright/test";

const CARRITO = [
  { id: "portal-2", cantidad: 1 },
  { id: "celeste", cantidad: 2 },
];

const renglon = (page, nombre) => page.getByRole("listitem").filter({ hasText: nombre });

test.beforeEach(async ({ page }) => {
  await page.goto("carrito");
  await page.evaluate((items) => localStorage.setItem("kitosgames:carrito", JSON.stringify(items)), CARRITO);
  await page.reload();
});

test("cambia cantidades, quita y deshace", async ({ page }) => {
  const portal = renglon(page, "Portal 2");
  await portal.getByRole("button", { name: "Sumar uno" }).click();
  await expect(portal).toContainText(/US\$\s19,98/);
  await expect(page.getByRole("link", { name: "Carrito, unidades: 4" })).toBeVisible();

  await page.getByRole("button", { name: "Quitar Portal 2" }).click();
  await expect(portal).toHaveCount(0);
  await page.getByRole("button", { name: "Deshacer" }).click();
  await expect(portal).toContainText(/US\$\s19,98/);

  await page.getByRole("button", { name: "Vaciar carrito" }).click();
  await expect(page.getByText("Tu carrito está vacío")).toBeVisible();
  await page.getByRole("button", { name: "Deshacer" }).click();
  await expect(page.getByRole("button", { name: /^Quitar/ })).toHaveCount(2);
});

test("explica los errores y confirma la compra", async ({ page }) => {
  await page.getByRole("link", { name: "Finalizar compra" }).click();
  await page.getByRole("button", { name: "Confirmar compra" }).click();
  await expect(page.getByText("Escribí tu nombre.")).toBeVisible();
  await expect(page.getByLabel("Nombre")).toBeFocused();

  await page.getByLabel("Nombre").fill("Ana");
  await expect(page.getByText("Escribí tu nombre.")).toHaveCount(0);
  await page.getByLabel("Apellido").fill("Prueba");
  await page.getByLabel("Email").fill("ana@ejemplo");
  await page.getByRole("button", { name: "Confirmar compra" }).click();
  await expect(page.getByLabel("Email")).toBeFocused();

  await page.getByLabel("Email").fill("ana@ejemplo.com");
  await page.getByRole("button", { name: "Confirmar compra" }).click();
  await expect(page.getByRole("heading", { name: "¡Gracias, Ana!" })).toBeFocused();
  await expect(page.getByText(/^KG-\w{8}$/)).toBeVisible();
  await expect(page.getByText(/^US\$\s49,97$/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Carrito, unidades: 0" })).toBeVisible();
});
