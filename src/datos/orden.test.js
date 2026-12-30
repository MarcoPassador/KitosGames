import { beforeEach, expect, it, vi } from "vitest";

const crearAlmacen = () => {
  const datos = new Map();
  return {
    getItem: (clave) => datos.get(clave) ?? null,
    setItem: (clave, valor) => datos.set(clave, valor),
    removeItem: (clave) => datos.delete(clave),
  };
};

const cargar = () => {
  vi.resetModules();
  return import("./orden");
};

beforeEach(() => vi.stubGlobal("sessionStorage", crearAlmacen()));

it("repite el número hasta que la compra termina", async () => {
  const { numeroDeOrden, cerrarOrden } = await cargar();
  const numero = numeroDeOrden();
  expect(numero).toMatch(/^KG-[0-9A-HJKMNP-TV-Z]{8}$/);
  expect(numeroDeOrden()).toBe(numero);
  cerrarOrden();
  expect(numeroDeOrden()).not.toBe(numero);
});

it("conserva el número al recargar la página", async () => {
  const numero = (await cargar()).numeroDeOrden();
  expect((await cargar()).numeroDeOrden()).toBe(numero);
});

it("funciona sin almacenamiento", async () => {
  vi.stubGlobal("sessionStorage", undefined);
  const { numeroDeOrden } = await cargar();
  expect(numeroDeOrden()).toBe(numeroDeOrden());
});
