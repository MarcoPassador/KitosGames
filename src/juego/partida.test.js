import { beforeEach, describe, expect, it, vi } from "vitest";
import { crearPartida, TIEMPOS } from "./partida";

const CUADRO = 1 / 60;
const MUNDO = {
  ancho: 200,
  alto: 120,
  techo: 30,
  quieto: false,
  baldosas: [
    { x: 20, y: 60, ancho: 40, alto: 20 },
    { x: 140, y: 60, ancho: 40, alto: 20 },
  ],
};

let avisos;
let partida;

const pasar = (segundos, mundo = MUNDO) => {
  for (let t = 0; t < segundos; t += CUADRO) partida.avanzar(CUADRO, mundo);
};

const pisar = (indice) => {
  const { x, y, ancho, alto } = MUNDO.baldosas[indice];
  Object.assign(partida.heroe, { x: x + ancho / 2, y: y + alto / 2 });
  pasar(CUADRO);
};

beforeEach(() => {
  avisos = { alPisar: vi.fn(), alElegir: vi.fn(), alFallar: vi.fn() };
  partida = crearPartida(avisos);
  partida.entrar("bosque", MUNDO);
});

describe("entrada", () => {
  it("empieza abajo, al centro y sin pisar nada", () => {
    expect(partida).toMatchObject({ fase: "entrada", heroe: { x: 100, mira: "arriba" } });
    expect(avisos.alPisar).toHaveBeenLastCalledWith(-1);
  });

  it("al terminar deja jugar", () => {
    pasar(TIEMPOS.entrada + 0.1);
    expect(partida.fase).toBe("jugar");
  });

  it("ignora la espada", () => {
    partida.espada();
    expect(avisos.alFallar).not.toHaveBeenCalled();
  });

  it("recuerda la respuesta tocada", () => {
    partida.caminarA(1);
    pasar(4);
    expect(avisos.alElegir).toHaveBeenCalledExactlyOnceWith(1);
  });
});

describe("jugar", () => {
  beforeEach(() => pasar(TIEMPOS.entrada + 0.1));

  it("camina mientras se empuja y para al soltar", () => {
    partida.empujar(-1, 0);
    pasar(0.5);
    const { x } = partida.heroe;
    expect(x).toBeLessThan(70);
    partida.empujar(0, 0);
    pasar(0.5);
    expect(partida.heroe).toMatchObject({ x, andado: 0 });
  });

  it("en diagonal no va más rápido", () => {
    const { x, y } = partida.heroe;
    partida.empujar(1, -1);
    pasar(0.2);
    const diagonal = Math.hypot(partida.heroe.x - x, partida.heroe.y - y);
    partida.heroe.x = x;
    partida.empujar(1, 0);
    pasar(0.2);
    expect(diagonal).toBeCloseTo(partida.heroe.x - x);
  });

  it("avisa una sola vez al pisar y al bajar", () => {
    avisos.alPisar.mockClear();
    pisar(0);
    pasar(0.2);
    expect(avisos.alPisar).toHaveBeenCalledExactlyOnceWith(0);
    partida.heroe.x = 100;
    pasar(CUADRO);
    expect(avisos.alPisar).toHaveBeenLastCalledWith(-1);
  });

  it("la espada fuera de una baldosa avisa y no elige", () => {
    partida.espada();
    pasar(2);
    expect(avisos.alFallar).toHaveBeenCalledOnce();
    expect(avisos.alElegir).not.toHaveBeenCalled();
  });

  it("la espada sobre una baldosa la elige una sola vez", () => {
    pisar(1);
    partida.espada();
    partida.espada();
    pasar(TIEMPOS.victoria + TIEMPOS.salida + 1);
    expect(avisos.alElegir).toHaveBeenCalledExactlyOnceWith(1);
  });

  it("se puede cambiar de respuesta en el camino", () => {
    partida.caminarA(0);
    pasar(0.1);
    partida.caminarA(1);
    pasar(4);
    expect(avisos.alElegir).toHaveBeenCalledExactlyOnceWith(1);
  });

  it("empujar la palanca cancela el camino", () => {
    partida.caminarA(0);
    pasar(0.05);
    partida.empujar(1, 0);
    pasar(0.05);
    partida.empujar(0, 0);
    pasar(4);
    expect(avisos.alElegir).not.toHaveBeenCalled();
  });

  it("después de elegir ya no acepta otra respuesta", () => {
    pisar(0);
    partida.espada();
    partida.caminarA(1);
    pasar(4);
    expect(avisos.alElegir).toHaveBeenCalledExactlyOnceWith(0);
  });
});

it("con movimiento reducido llega sin caminar", () => {
  const mundo = { ...MUNDO, quieto: true };
  partida.entrar("bosque", mundo);
  pasar(TIEMPOS.entrada + 0.1, mundo);
  partida.caminarA(0);
  pasar(CUADRO * 2, mundo);
  expect(partida).toMatchObject({ fase: "victoria", heroe: { x: 40 } });
});
