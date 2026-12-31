import { describe, expect, it } from "vitest";
import { armarOrden, armarRenglones, leerItems, restaurarItems } from "./carrito";

const JUEGOS = [
  { id: "a", name: "Juego A", price: 1000, stock: 5 },
  { id: "b", name: "Juego B", price: 2500, stock: 2 },
  { id: "c", name: "Juego C", price: 900, stock: 0 },
];

describe("leerItems", () => {
  it.each([null, "", "nada", "{}", "5"])("con %j devuelve un carrito vacío", (texto) => {
    expect(leerItems(texto)).toEqual([]);
  });

  it("descarta lo inválido y lo repetido", () => {
    const bueno = { id: "a", cantidad: 2 };
    const malos = [null, { id: 3, cantidad: 1 }, { id: "b", cantidad: 0 }, { id: "b", cantidad: 1.5 }];
    expect(leerItems(JSON.stringify([bueno, ...malos, { id: "a", cantidad: 9 }]))).toEqual([bueno]);
  });
});

describe("armarRenglones", () => {
  it("toma nombre y precio del catálogo y calcula el subtotal", () => {
    const [renglon] = armarRenglones([{ id: "a", cantidad: 3, price: 1 }], JUEGOS);
    expect(renglon).toMatchObject({ name: "Juego A", cantidad: 3, subtotal: 3000, ajustado: false });
  });

  it("ajusta la cantidad al stock y lo marca", () => {
    const [renglon] = armarRenglones([{ id: "b", cantidad: 9 }], JUEGOS);
    expect(renglon).toMatchObject({ cantidad: 2, subtotal: 5000, ajustado: true });
  });

  it("omite lo que no existe o no tiene stock", () => {
    const items = ["c", "z"].map((id) => ({ id, cantidad: 1 }));
    expect(armarRenglones(items, JUEGOS)).toEqual([]);
  });
});

it("no arrastra errores de redondeo en los centavos", () => {
  const juegos = [
    { id: "a", price: 19.99, stock: 9 },
    { id: "b", price: 14.99, stock: 9 },
  ];
  const renglones = armarRenglones(
    [
      { id: "a", cantidad: 3 },
      { id: "b", cantidad: 7 },
    ],
    juegos
  );
  expect(renglones.map(({ subtotal }) => subtotal)).toEqual([59.97, 104.93]);
  expect(armarOrden(renglones).total).toBe(164.9);
});

describe("restaurarItems", () => {
  const [a, b, c] = ["a", "b", "c"].map((id) => ({ id, cantidad: 1 }));

  it("devuelve lo quitado a su lugar", () => {
    expect(restaurarItems([a, b, c], [a, c])).toEqual([a, b, c]);
  });

  it("respeta lo que cambió después", () => {
    const cambiado = { id: "a", cantidad: 4 };
    expect(restaurarItems([a, b], [cambiado, c])).toEqual([cambiado, b, c]);
  });
});

it("la orden lleva solo juegos y total", () => {
  const items = [
    { id: "a", cantidad: 2 },
    { id: "b", cantidad: 1 },
  ];
  expect(armarOrden(armarRenglones(items, JUEGOS))).toEqual({
    items: [
      { id: "a", name: "Juego A", price: 1000, quantity: 2, subtotal: 2000 },
      { id: "b", name: "Juego B", price: 2500, quantity: 1, subtotal: 2500 },
    ],
    total: 4500,
  });
});
