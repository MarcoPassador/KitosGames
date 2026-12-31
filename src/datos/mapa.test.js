import { describe, expect, it } from "vitest";
import juegos from "./juegos.json";
import {
  buscarVecina,
  ETIQUETAS,
  explicarFalta,
  FORMAS,
  nombrarConstelacion,
  tieneEtiqueta,
  ubicar,
  ubicarZonas,
} from "./mapa";
import { ordenar, recomendar } from "./recomendador";

const LARGA = "pc-sillon-accion-desafio-semanas-fantasia-sinlimite-nivel-ciencia-nuevo-pensar".split("-");
const FLECHAS = [
  [0, -1],
  [0, 1],
  [-1, 0],
  [1, 0],
];

describe.each(Object.keys(FORMAS))("forma %s", (nombre) => {
  const forma = FORMAS[nombre];
  const generos = ubicar(juegos, forma);
  const estrellas = generos.flatMap((genero) => genero.estrellas);
  const media = forma.paso / 2;

  it("ubica todos los juegos, con su género", () => {
    expect(estrellas).toHaveLength(juegos.length);
    expect(generos.map((genero) => genero.nombre)).not.toContain("Otros");
    for (const genero of generos) {
      expect(genero.estrellas.every(({ juego }) => juego.genre === genero.nombre)).toBe(true);
    }
  });

  it("ninguna estrella se encima con otra ni se sale", () => {
    for (const [i, a] of estrellas.entries()) {
      expect(a.x).toBeGreaterThanOrEqual(media);
      expect(a.x).toBeLessThanOrEqual(forma.ancho - media);
      expect(a.y).toBeGreaterThanOrEqual(media);
      for (const b of estrellas.slice(0, i)) {
        expect(Math.hypot(a.x - b.x, a.y - b.y), `${a.juego.id} y ${b.juego.id}`).toBeGreaterThanOrEqual(forma.paso - 0.1);
      }
    }
  });

  it("ninguna estrella tapa el nombre de un género", () => {
    for (const { nombre: genero, x, y } of generos) {
      const mitad = genero.length * 3.8;
      const encima = estrellas.filter((e) => Math.abs(e.x - x) < mitad + 6 && Math.abs(e.y - y) < 14);
      expect(encima.map(({ juego }) => juego.id), genero).toEqual([]);
    }
  });

  it("con las flechas se llega a todas las estrellas", () => {
    const vistas = new Set([estrellas[0]]);
    for (const estrella of vistas) {
      for (const flecha of FLECHAS) vistas.add(buscarVecina(estrellas, estrella, flecha));
    }
    expect(vistas.size).toBe(estrellas.length);
  });

  it("un género desconocido va a Otros", () => {
    const con = ubicar([...juegos, { ...juegos[0], id: "nuevo", genre: "Ritmo" }], forma);
    expect(con.at(-1)).toMatchObject({ nombre: "Otros", estrellas: [{ juego: { id: "nuevo" } }] });
  });

  it("cada familia tiene su zona", () => {
    expect(ubicarZonas(forma)).toHaveLength(4);
  });
});

it("los tres primeros del orden son los recomendados", () => {
  const primeros = ordenar(juegos, LARGA).slice(0, 3);
  expect(primeros.map(({ juego }) => juego.id)).toEqual(recomendar(juegos, LARGA).map(({ juego }) => juego.id));
});

it("se puede ordenar a medio responder, y un juego descartado no vuelve", () => {
  let anteriores = juegos;
  for (const i of LARGA.keys()) {
    const quedan = ordenar(juegos, LARGA.slice(0, i + 1)).map(({ juego }) => juego);
    expect(quedan.length).toBeGreaterThan(0);
    expect(anteriores).toEqual(expect.arrayContaining(quedan));
    anteriores = quedan;
  }
});

it("cada etiqueta enciende algún juego", () => {
  expect(ETIQUETAS).toHaveLength(14);
  for (const etiqueta of ETIQUETAS) {
    expect(juegos.some((juego) => tieneEtiqueta(juego, etiqueta))).toBe(true);
  }
});

it("la constelación sale de lo que se busca y la dificultad", () => {
  expect(nombrarConstelacion(LARGA)).toBe("El Rayo Indomable");
});

it.each([
  [{ platforms: ["ps5"], stock: 1 }, "No está en PC."],
  [{ platforms: ["pc"], stock: 1 }, "En PC no se puede jugar de a dos en el sillón."],
  [{ platforms: ["pc"], stock: 0 }, "No tiene stock."],
])("explica por qué no se puede jugar %j", (juego, texto) => {
  expect(explicarFalta(juego, LARGA)).toBe(texto);
});
