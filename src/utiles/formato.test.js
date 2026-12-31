import { expect, it } from "vitest";
import { precio } from "./formato";

it.each([
  [59.99, "US$ 59,99"],
  [164.9, "US$ 164,90"],
  [1399.86, "US$ 1.399,86"],
  [40, "US$ 40"],
])("escribe %d como %s", (valor, texto) => {
  expect(precio(valor).replace(/\s/g, " ")).toBe(texto);
});
