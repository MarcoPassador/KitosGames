import { describe, expect, it } from "vitest";
import juegos from "../datos/juegos.json";
import { enV1, enV2, FICHAS } from "./rutas";

describe("de la 2.0 a la 1.0", () => {
  it.each([
    ["/", ""],
    ["/carrito", "carrito"],
    ["/checkout", "checkout"],
    ["/juegos/ps4", "juegos/ps4"],
    ["/juegos/ps5", "juegos/ps4"],
    ["/juegos/xboxseries", "juegos/xbox"],
    ["/detalle/skyrim", "detalle/r3cCufhXC9iNnimq71a9"],
  ])("%s lleva a /v1/%s", (ruta, destino) => expect(enV1(ruta)).toBe(destino));

  it.each(["/juegos", "/juegos/nintendo", "/detalle/celeste", "/jugar", "/nada"])(
    "%s no existía y lleva a Inicio",
    (ruta) => expect(enV1(ruta)).toBe("")
  );
});

describe("de la 1.0 a la 2.0", () => {
  it.each([
    ["/carrito", "carrito"],
    ["/juegos/xbox", "juegos/xbox"],
    ["/detalle/OQit3rE1Hn6zbrJkwBZr", "detalle/god-of-war"],
  ])("%s lleva a /%s", (ruta, destino) => expect(enV2(ruta)).toBe(destino));

  it.each(["/", "/juegos/toString", "/detalle/toString", "/nada"])("%s lleva a Inicio", (ruta) =>
    expect(enV2(ruta)).toBe("")
  );
});

it("un juego que la 1.0 no tenía lleva a Inicio", () => {
  const conFicha = juegos.filter(({ id }) => enV1(`/detalle/${id}`) !== "").map(({ id }) => id);
  expect(conFicha.sort()).toEqual(Object.values(FICHAS).sort());
});

it("las cuatro fichas de la 1.0 siguen en el catálogo", () => {
  const ids = juegos.map(({ id }) => id);
  expect(ids).toEqual(expect.arrayContaining(Object.values(FICHAS)));
});
