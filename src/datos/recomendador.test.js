import { describe, expect, it } from "vitest";
import juegos from "./juegos.json";
import { buscarPregunta, estaCompleta, leerRespuestas, recomendar, responder, TOTAL } from "./recomendador";

const COMPLETA = ["playstation", "solo", "accion", "desafio", "semanas", "fantasia", "hasta5000"];

const crearJuego = (cambios) => ({
  id: "juego",
  platforms: ["pc"],
  players: { solo: 3 },
  price: 3000,
  stock: 5,
  ...cambios,
  traits: {
    seek: { accion: 3 },
    challenge: { desafio: 3 },
    length: { semanas: 3 },
    world: { fantasia: 3 },
    ...cambios?.traits,
  },
});

const idsPara = (plataforma, lista, { modo = "solo", presupuesto = "hasta5000" } = {}) =>
  recomendar(lista, [plataforma, modo, ...COMPLETA.slice(2, -1), presupuesto]).map(({ juego }) => juego.id);

const todasLasPartidas = () => {
  const partidas = [];
  const seguir = (respuestas) => {
    if (estaCompleta(respuestas)) {
      partidas.push(respuestas);
      return;
    }
    for (const { id } of buscarPregunta(respuestas).opciones) seguir(responder(respuestas, id));
  };
  seguir([]);
  return partidas;
};

describe("leerRespuestas", () => {
  it.each([
    ["", []],
    ["cualquiera", []],
    ["constructor", []],
    ["nintendo", ["nintendo"]],
    ["nintendo-solo", ["nintendo"]],
    ["switch2-solo", ["switch2", "solo"]],
    ["pc-solo-nada-desafio", ["pc", "solo"]],
    [COMPLETA.join("-"), COMPLETA],
    [`${COMPLETA.join("-")}-extra`, COMPLETA],
  ])("lee %j", (texto, esperado) => {
    expect(leerRespuestas(texto)).toEqual(esperado);
  });
});

describe("buscarPregunta", () => {
  it("solo Nintendo pregunta el modelo", () => {
    expect(buscarPregunta(["nintendo"])).toMatchObject({ numero: 1, titulo: "¿Cuál tenés?" });
    expect(responder(["nintendo"], "switch")).toEqual(["switch"]);
    for (const id of ["pc", "playstation", "xbox"]) expect(buscarPregunta([id]).numero).toBe(2);
  });

  it("al completar las preguntas aparece el cofre", () => {
    expect(COMPLETA).toHaveLength(TOTAL);
    expect(buscarPregunta(COMPLETA).escena).toBe("torre");
  });
});

describe("recomendar", () => {
  it("descarta los que no tienen stock, consola o forma de jugar", () => {
    const lista = [
      crearJuego({ id: "sin-stock", stock: 0 }),
      crearJuego({ id: "otra-consola", platforms: ["ps5"] }),
      crearJuego({ id: "de-a-dos", players: { sillon: 3 } }),
      crearJuego({ id: "va" }),
    ];
    expect(idsPara("pc", lista)).toEqual(["va"]);
  });

  it("respeta los modos que faltan en una consola", () => {
    const lista = [
      crearJuego({ platforms: ["pc", "xboxone"], players: { solo: 3, sillon: 3 }, without: { sillon: ["pc"] } }),
    ];
    expect(idsPara("pc", lista)).toHaveLength(1);
    expect(idsPara("pc", lista, { modo: "sillon" })).toHaveLength(0);
    expect(idsPara("xbox", lista, { modo: "sillon" })).toHaveLength(1);
  });

  it("va primero el que cumple lo que se busca, aunque falle en lo demás", () => {
    const lista = [
      crearJuego({ id: "otra-cosa", traits: { seek: { pensar: 3 } } }),
      crearJuego({ id: "lo-que-busca", traits: { challenge: {}, length: {}, world: {} } }),
    ];
    expect(idsPara("pc", lista)).toEqual(["lo-que-busca", "otra-cosa"]);
  });

  it("ordena por afinidad con cada gusto y con la forma de jugar", () => {
    const lista = [
      crearJuego({ id: "opuesto", traits: { world: {} } }),
      crearJuego({ id: "algo", traits: { world: { fantasia: 1 } } }),
      crearJuego({ id: "pensado-para-grupo", players: { solo: 1 } }),
      crearJuego({ id: "bien", traits: { world: { fantasia: 2 } } }),
      crearJuego({ id: "justo" }),
    ];
    const orden = (ids) => idsPara("pc", lista.filter(({ id }) => ids.includes(id)));
    expect(orden(["opuesto", "algo", "justo"])).toEqual(["justo", "algo", "opuesto"]);
    expect(orden(["pensado-para-grupo", "bien", "justo"])).toEqual(["justo", "bien", "pensado-para-grupo"]);
  });

  it("en un empate prefiere el más específico", () => {
    const lista = [
      crearJuego({ id: "un-poco-de-todo", traits: { seek: { accion: 3, historia: 3, explorar: 3 } } }),
      crearJuego({ id: "especifico" }),
    ];
    expect(idsPara("pc", lista)).toEqual(["especifico", "un-poco-de-todo"]);
  });

  it("solo da como motivo lo que cumple bien", () => {
    const [{ motivos }] = recomendar([crearJuego({ platforms: ["ps5"], traits: { length: { semanas: 1 } } })], COMPLETA);
    expect(motivos).toEqual(["jugar por tu cuenta", "acción", "un desafío", "un mundo de fantasía"]);
  });

  it("deja para el final los que pasan el presupuesto", () => {
    const traits = { seek: {}, challenge: {}, length: {}, world: {} };
    const lista = [crearJuego({ id: "caro", price: 9000 }), crearJuego({ id: "barato", traits })];
    expect(idsPara("pc", lista)).toEqual(["barato", "caro"]);
    expect(idsPara("pc", lista, { presupuesto: "sinlimite" })).toEqual(["caro", "barato"]);
  });

  it("la consola nueva incluye los juegos de la anterior, y no al revés", () => {
    const lista = [
      crearJuego({ id: "viejo", platforms: ["switch"] }),
      crearJuego({ id: "nuevo", platforms: ["switch2"] }),
    ];
    expect(idsPara("switch2", lista)).toEqual(["viejo", "nuevo"]);
    expect(idsPara("switch", lista)).toEqual(["viejo"]);
  });

  it("dice para qué modelos está cada juego", () => {
    const [{ versiones }] = recomendar([crearJuego({ platforms: ["pc", "ps4", "ps5"] })], COMPLETA);
    expect(versiones).toEqual(["ps5", "ps4"]);
  });
});

describe("catálogo real", () => {
  const partidas = todasLasPartidas();
  const resultados = partidas.map((respuestas) => recomendar(juegos, respuestas));

  it("toda partida termina con tres juegos con stock y dentro del presupuesto", () => {
    expect(partidas).toHaveLength(6480);
    for (const sugeridos of resultados) {
      expect(sugeridos).toHaveLength(3);
      expect(sugeridos[0].seExcede).toBe(false);
      expect(sugeridos.every(({ juego }) => juego.stock > 0)).toBe(true);
    }
  });

  it("todos los juegos con stock se pueden recomendar", () => {
    const sugeridos = new Set(resultados.flatMap((lista) => lista.map(({ juego }) => juego.id)));
    const conStock = juegos.filter(({ stock }) => stock > 0).map(({ id }) => id);
    expect(conStock.filter((id) => !sugeridos.has(id))).toEqual([]);
  });

  it("el primero siempre cumple lo que se busca", () => {
    const fallas = partidas.filter((respuestas, i) => !(resultados[i][0].juego.traits.seek[respuestas[2]] >= 2));
    expect(fallas).toEqual([]);
  });

  it("casi nunca falla en más de un gusto por completo", () => {
    const contrarios = ({ juego: { traits } }, respuestas) =>
      ["seek", "challenge", "length", "world"].filter((rasgo, i) => !traits[rasgo][respuestas[i + 2]]).length;
    const malas = partidas.filter((respuestas, i) => contrarios(resultados[i][0], respuestas) > 1);
    expect(malas.length / partidas.length).toBeLessThan(0.02);
  });

  it("ningún juego gana más de una de cada diez partidas", () => {
    const victorias = Object.groupBy(resultados, ([{ juego }]) => juego.id);
    const maximo = Math.max(...Object.values(victorias).map(({ length }) => length));
    expect(maximo / partidas.length).toBeLessThan(0.1);
  });

  it.each(juegos)("$id tiene etiquetas válidas", ({ platforms, players, without = {}, traits }) => {
    const opciones = Object.fromEntries(
      ["players", "seek", "challenge", "length", "world"].map((rasgo, i) => [
        rasgo,
        buscarPregunta(COMPLETA.slice(0, i + 1)).opciones.map(({ id }) => id),
      ])
    );
    for (const [rasgo, afinidades] of Object.entries({ players, ...traits })) {
      expect(opciones[rasgo]).toEqual(expect.arrayContaining(Object.keys(afinidades)));
      expect(Object.values(afinidades).every((valor) => [1, 2, 3].includes(valor))).toBe(true);
      expect(Math.max(...Object.values(afinidades))).toBeGreaterThan(1);
    }
    for (const [modo, consolas] of Object.entries(without)) {
      expect(players).toHaveProperty(modo);
      expect(platforms).toEqual(expect.arrayContaining(consolas));
    }
  });
});
