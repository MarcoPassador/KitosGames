import { describe, expect, it } from "vitest";
import { ALTO_HEROE, buscarPisada, crearHeroe, direccionHacia, elegirPose, mover } from "./heroe";

const MUNDO = { ancho: 200, alto: 120, techo: 30 };
const BALDOSAS = [
  { x: 20, y: 60, ancho: 40, alto: 20 },
  { x: 100, y: 60, ancho: 40, alto: 20 },
];
const heroeEn = (x, y) => ({ ...crearHeroe(), x, y });

describe("mover", () => {
  it("avanza la distancia pedida", () => {
    const heroe = heroeEn(100, 80);
    mover(heroe, { x: 1, y: 0 }, 5, MUNDO);
    expect(heroe).toMatchObject({ x: 105, y: 80, andado: 5 });
  });

  it.each([
    ["derecha", { x: 1, y: 0 }, { mira: "lado", espejo: false }],
    ["izquierda", { x: -1, y: 0 }, { mira: "lado", espejo: true }],
    ["arriba", { x: 0, y: -1 }, { mira: "arriba" }],
    ["abajo", { x: 0, y: 1 }, { mira: "abajo" }],
  ])("mira hacia %s", (_, direccion, esperado) => {
    const heroe = heroeEn(100, 80);
    mover(heroe, direccion, 1, MUNDO);
    expect(heroe).toMatchObject(esperado);
  });

  it("no sale del escenario ni se mete en el diálogo", () => {
    const heroe = heroeEn(100, 80);
    mover(heroe, { x: -1, y: -1 }, 999, MUNDO);
    expect(heroe).toMatchObject({ x: 10, y: MUNDO.techo + ALTO_HEROE });
    mover(heroe, { x: 1, y: 1 }, 999, MUNDO);
    expect(heroe).toMatchObject({ x: 190, y: 117 });
  });
});

describe("buscarPisada", () => {
  it("devuelve la baldosa que está bajo los pies", () => {
    expect(buscarPisada({ x: 40, y: 70 }, BALDOSAS)).toBe(0);
    expect(buscarPisada({ x: 120, y: 70 }, BALDOSAS)).toBe(1);
  });

  it("devuelve -1 entre dos baldosas", () => {
    expect(buscarPisada({ x: 80, y: 70 }, BALDOSAS)).toBe(-1);
  });
});

describe("direccionHacia", () => {
  it("apunta a la baldosa con largo 1", () => {
    const { x, y, falta } = direccionHacia({ x: 40, y: 75 }, BALDOSAS[1]);
    expect({ x, y, falta }).toEqual({ x: 1, y: 0, falta: 80 });
  });

  it("no divide por cero al llegar", () => {
    expect(direccionHacia({ x: 40, y: 75 }, BALDOSAS[0])).toEqual({ x: 0, y: 0, falta: 0 });
  });
});

describe("elegirPose", () => {
  it("alterna los pies al caminar y los junta al parar", () => {
    const pose = (andado) => elegirPose({ mira: "abajo", andado });
    expect([pose(0), pose(1), pose(8), pose(15)]).toEqual(["abajo", "abajo1", "abajo2", "abajo1"]);
  });
});
