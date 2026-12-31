import { expect, it } from "vitest";
import { buscarPregunta } from "../datos/preguntas";
import { COLORES, leerDibujo, NOMBRES } from "./dibujos";
import { ESCENAS } from "./escenas";
import { elegirPose } from "./heroe";

it.each(NOMBRES)("%s usa solo colores de la paleta", (nombre) => {
  const letras = new Set(leerDibujo(nombre).filas.join(""));
  const desconocidas = [...letras].filter((letra) => !COLORES[letra] && !". ".includes(letra));
  expect(desconocidas).toEqual([]);
});

it("hay una pose para cada dirección y cada paso", () => {
  for (const mira of ["abajo", "arriba", "lado"]) {
    for (const andado of [0, 1, 8]) expect(NOMBRES).toContain(elegirPose({ mira, andado }));
  }
});

it("cada pregunta tiene su escena, y cada respuesta, su dibujo", () => {
  const respuestas = ["pc", "solo", "accion", "desafio", "meses", "real", "hasta40", "nivel", "ninguno", "igual"];
  const partidas = [
    { modo: "", respuestas: [] },
    { modo: "largo", respuestas: ["nintendo"] },
    ...[...respuestas, ""].map((_, i) => ({ modo: "largo", respuestas: respuestas.slice(0, i) })),
  ];
  for (const { escena, opciones } of partidas.map(buscarPregunta)) {
    expect(ESCENAS).toHaveProperty(escena);
    for (const { dibujo } of opciones) expect(NOMBRES).toContain(dibujo);
  }
});
