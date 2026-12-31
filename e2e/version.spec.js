import { expect, test } from "@playwright/test";

test("el control de versiones lleva a la misma página", async ({ page }) => {
  const version = page.getByRole("navigation", { name: "Versión del sitio" });
  const link = version.getByRole("link", { name: "1.0" });

  await page.goto("detalle/skyrim");
  await expect(link).toHaveAttribute("href", "/KitosGames/v1/detalle/r3cCufhXC9iNnimq71a9");
  await page.getByRole("link", { name: "Xbox", exact: true }).click();
  await expect(link).toHaveAttribute("href", "/KitosGames/v1/juegos/xbox");
});

test("el control de versiones no tapa los controles del juego", async ({ page }) => {
  await page.goto("jugar");
  const version = page.getByRole("navigation", { name: "Versión del sitio" });
  await expect(version).toHaveCSS("position", "relative");
});

test("la 1.0 se ve y vuelve a la 2.0", async ({ page }) => {
  await page.goto("v1/");
  await expect(page.getByRole("link", { name: "Ver más" })).toHaveCount(4);
  await page.goto("v1/detalle/VNSZEP32pwiORjvjhto2");
  await expect(page.getByRole("heading", { name: "Elden Ring" })).toBeVisible();
  await expect(page.getByAltText("portada")).toHaveJSProperty("naturalWidth", 400);
  await page.getByRole("navigation", { name: "Versión del sitio" }).getByRole("link", { name: "2.0" }).click();
  await expect(page).toHaveURL(/\/KitosGames\/detalle\/elden-ring$/);
});
