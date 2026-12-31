import { describe, expect, it } from "vitest";
import {
  buscarPregunta,
  contarRespuesta,
  estaCompleta,
  leerPartida,
  recortarACorta,
  responder,
  SIN_EMPEZAR,
  volver,
} from "./preguntas";

const CORTA = ["playstation", "solo", "accion", "desafio", "semanas", "fantasia", "hasta40"];
const LARGA = [...CORTA, "nivel", "ciencia", "nuevo", "pensar"];

const ids = (partida) => buscarPregunta(partida).opciones.map(({ id }) => id);

describe("leerPartida", () => {
  it.each([
    ["", []],
    ["cualquiera", []],
    ["constructor", []],
    ["nintendo", ["nintendo"]],
    ["nintendo-solo", ["nintendo"]],
    ["switch2-solo", ["switch2", "solo"]],
    ["pc-solo-nada-desafio", ["pc", "solo"]],
    [CORTA.join("-"), CORTA],
    [LARGA.join("-"), CORTA],
  ])("en el corto lee %j", (texto, respuestas) => {
    expect(leerPartida("corto", texto)).toEqual({ modo: "corto", respuestas });
  });

  it.each([
    [CORTA.join("-"), CORTA],
    [LARGA.join("-"), LARGA],
    [`${LARGA.join("-")}-extra`, LARGA],
    [[...CORTA, "nivel", "fantasia"].join("-"), LARGA.slice(0, 8)],
    [[...LARGA.slice(0, 10), "accion"].join("-"), LARGA.slice(0, 10)],
  ])("en el largo lee %j", (texto, respuestas) => {
    expect(leerPartida("largo", texto)).toEqual({ modo: "largo", respuestas });
  });

  it("un link sin modo es del corto, y sin respuestas todavía no empezó", () => {
    expect(leerPartida(null, CORTA.join("-"))).toEqual({ modo: "corto", respuestas: CORTA });
    expect(leerPartida("otro", "pc")).toEqual({ modo: "corto", respuestas: ["pc"] });
    expect(leerPartida(null, "")).toEqual(SIN_EMPEZAR);
  });
});

describe("recorrido", () => {
  it("lo primero es elegir el modo", () => {
    expect(ids(SIN_EMPEZAR)).toEqual(["corto", "largo"]);
    expect(responder(SIN_EMPEZAR, "largo")).toEqual({ modo: "largo", respuestas: [] });
    expect(buscarPregunta({ modo: "largo", respuestas: [] })).toMatchObject({ numero: 1, total: 11 });
  });

  it("solo Nintendo pregunta el modelo", () => {
    const partida = { modo: "corto", respuestas: ["nintendo"] };
    expect(buscarPregunta(partida)).toMatchObject({ numero: 1, titulo: "¿Cuál tenés?" });
    expect(responder(partida, "switch").respuestas).toEqual(["switch"]);
    for (const id of ["pc", "playstation", "xbox"]) {
      expect(buscarPregunta({ modo: "corto", respuestas: [id] }).numero).toBe(2);
    }
  });

  it("al completar las preguntas aparece el cofre", () => {
    expect(buscarPregunta({ modo: "corto", respuestas: CORTA }).escena).toBe("torre");
    expect(buscarPregunta({ modo: "largo", respuestas: LARGA }).escena).toBe("torre");
  });

  it("las respuestas del corto sirven para seguir en el largo", () => {
    const partida = { modo: "largo", respuestas: CORTA };
    expect(estaCompleta(partida)).toBe(false);
    expect(buscarPregunta(partida)).toMatchObject({ numero: 8, total: 11 });
    expect(recortarACorta(LARGA)).toEqual(CORTA);
  });

  it("no vuelve a ofrecer el mundo ni la búsqueda ya elegidos", () => {
    expect(ids({ modo: "largo", respuestas: LARGA.slice(0, 8) })).toEqual(["ciencia", "real", "colorido", "ninguno"]);
    expect(ids({ modo: "largo", respuestas: LARGA.slice(0, 10) })).toEqual(["historia", "explorar", "pensar", "nada"]);
  });

  it("volver deshace una respuesta y, al principio, el modo", () => {
    expect(volver({ modo: "largo", respuestas: ["pc", "solo"] })).toEqual({ modo: "largo", respuestas: ["pc"] });
    expect(volver({ modo: "largo", respuestas: [] })).toEqual(SIN_EMPEZAR);
  });

  it("cuenta cada respuesta con su pregunta", () => {
    expect(contarRespuesta(LARGA, 0)).toBe("¿Dónde vas a jugar? PlayStation");
    expect(contarRespuesta(["switch2"], 0)).toBe("¿Dónde vas a jugar? Switch 2");
    expect(contarRespuesta(LARGA, 10)).toBe("¿Qué preferís evitar? Pensar mucho");
  });
});
