import { expect, it } from "vitest";
import { buscarPregunta } from "../datos/recomendador";
import { COLORES, leerDibujo, NOMBRES } from "./dibujos";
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

it("cada respuesta tiene su dibujo", () => {
  const partidas = [[], ["nintendo"], ["pc"]];
  for (const id of ["solo", "accion", "desafio", "meses", "real"]) partidas.push([...partidas.at(-1), id]);
  const dibujos = partidas.flatMap((respuestas) => buscarPregunta(respuestas).opciones.map(({ dibujo }) => dibujo));
  expect(dibujos).toHaveLength(26);
  for (const dibujo of dibujos) expect(NOMBRES).toContain(dibujo);
});
