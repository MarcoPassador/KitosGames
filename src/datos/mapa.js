import { buscarFamilia, FAMILIAS } from "./familias";
import { buscarCategoria, buscarPlataforma } from "./plataformas";
import { buscarOpcion, GUSTOS, nombrar } from "./preguntas";

const OTROS = "Otros";
const COLOR_OTROS = "#b9cdc8";

// Por género: dónde va el nombre y el radio máximo de sus estrellas, en píxeles.
// "paso" es la distancia mínima entre estrellas, y "aire", la que hay hasta el nombre
export const FORMAS = {
  ancha: {
    ancho: 780,
    alto: 460,
    paso: 28,
    aire: 25,
    generos: {
      "Acción y aventura": [145, 190, 84],
      Aventura: [315, 100, 36],
      Terror: [315, 190, 26],
      Rol: [510, 190, 80],
      Roguelike: [690, 190, 50],
      Estrategia: [100, 340, 42],
      Puzles: [290, 340, 42],
      Simulación: [100, 435, 28],
      Supervivencia: [290, 435, 28],
      Plataformas: [485, 340, 56],
      Carreras: [625, 340, 42],
      Cooperativo: [725, 340, 28],
      Disparos: [625, 435, 28],
      Deportes: [725, 435, 28],
      Lucha: [485, 435, 28],
      [OTROS]: [390, 435, 28],
    },
  },
  alta: {
    ancho: 288,
    alto: 600,
    paso: 24,
    aire: 21,
    generos: {
      "Acción y aventura": [80, 152, 66],
      Aventura: [220, 88, 32],
      Terror: [220, 152, 17],
      Rol: [80, 268, 46],
      Roguelike: [213, 268, 40],
      Estrategia: [75, 353, 32],
      Puzles: [213, 353, 32],
      Simulación: [75, 414, 17],
      Supervivencia: [213, 414, 17],
      Plataformas: [66, 530, 46],
      Carreras: [170, 530, 32],
      Cooperativo: [243, 530, 25],
      Disparos: [170, 588, 17],
      Deportes: [243, 588, 17],
      Lucha: [66, 588, 17],
      [OTROS]: [144, 353, 17],
    },
  },
};

const CONSTELACIONES = {
  accion: { tranquilo: "La Chispa Traviesa", equilibrado: "La Flecha Certera", desafio: "El Rayo Indomable" },
  historia: { tranquilo: "El Cuento del Fogón", equilibrado: "La Pluma Viajera", desafio: "El Libro de Hierro" },
  explorar: { tranquilo: "El Barrilete Suelto", equilibrado: "La Brújula Inquieta", desafio: "La Cumbre Lejana" },
  pensar: { tranquilo: "El Mate Pensativo", equilibrado: "El Reloj Paciente", desafio: "El Nudo Imposible" },
};

export const ETIQUETAS = GUSTOS.flatMap(({ id, opciones }) =>
  opciones.map((opcion) => ({ clave: `${id}.${opcion.id}`, nombre: opcion.nombre, grupo: id, valor: opcion.id }))
);

// La menor distancia entre dos puntos de la espiral, con separación 1
const DISTANCIA_MINIMA = 1.546;
const ANGULO = Math.PI * (3 - Math.sqrt(5));
const distancia = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// Espiral de girasol, apoyada justo encima del nombre
const repartir = (juegos, [x, y, radio], { paso, aire }) => {
  const separacion = Math.min(paso / DISTANCIA_MINIMA, radio / Math.sqrt(juegos.length - 0.5));
  const puntos = juegos.map((_, i) => {
    const lejos = separacion * Math.sqrt(i + 0.5);
    return { x: lejos * Math.cos(i * ANGULO), y: lejos * Math.sin(i * ANGULO) };
  });
  const equis = puntos.map((punto) => punto.x);
  const medio = (Math.min(...equis) + Math.max(...equis)) / 2;
  const piso = Math.max(...puntos.map((punto) => punto.y));
  return juegos.map((juego, i) => ({ juego, x: x + puntos[i].x - medio, y: y - aire + puntos[i].y - piso }));
};

const unir = (estrellas) =>
  estrellas.slice(1).map((estrella, i) => {
    const anteriores = estrellas.slice(0, i + 1);
    return [estrella, anteriores.reduce((a, b) => (distancia(estrella, b) < distancia(estrella, a) ? b : a))];
  });

export const ubicar = (juegos, forma) => {
  const { generos } = forma;
  const porGenero = Map.groupBy(juegos, ({ genre }) => (generos[genre] ? genre : OTROS));

  return Object.entries(generos)
    .filter(([nombre]) => porGenero.has(nombre))
    .map(([nombre, lugar]) => {
      const estrellas = repartir(porGenero.get(nombre), lugar, forma);
      const [x, y] = lugar;
      const color = buscarFamilia(nombre)?.color ?? COLOR_OTROS;
      return { nombre, color, x, y, estrellas, trazos: unir(estrellas) };
    });
};

export const ubicarZonas = ({ generos }) =>
  FAMILIAS.map(({ id, color, generos: nombres }) => {
    const lugares = nombres.map((nombre) => generos[nombre]);
    const izquierda = Math.min(...lugares.map(([x, , radio]) => x - radio));
    const derecha = Math.max(...lugares.map(([x, , radio]) => x + radio));
    const arriba = Math.min(...lugares.map(([, y, radio]) => y - 2 * radio));
    const abajo = Math.max(...lugares.map(([, y]) => y));
    return {
      id,
      color,
      x: (izquierda + derecha) / 2,
      y: (arriba + abajo) / 2,
      ancho: derecha - izquierda,
      alto: abajo - arriba,
    };
  });

// La más cercana hacia ese lado; desviarse cuenta doble
export const buscarVecina = (estrellas, actual, [haciaX, haciaY]) => {
  const costo = ({ x, y }) => {
    const avance = (x - actual.x) * haciaX + (y - actual.y) * haciaY;
    const desvio = Math.abs((x - actual.x) * haciaY) + Math.abs((y - actual.y) * haciaX);
    return avance > 1 ? avance + 2 * desvio : Infinity;
  };
  const mejor = estrellas.reduce((a, b) => (costo(b) < costo(a) ? b : a));
  return costo(mejor) < Infinity ? mejor : actual;
};

export const tieneEtiqueta = ({ traits }, { grupo, valor }) => traits[grupo][valor] >= 2;

export const nombrarConstelacion = (respuestas) => {
  const { seek, challenge } = nombrar(respuestas);
  return CONSTELACIONES[seek][challenge];
};

export const explicarFalta = ({ platforms, stock }, respuestas) => {
  const { consola, jugadores } = nombrar(respuestas);
  const { nombre, consolas } = buscarCategoria(consola);
  const posibles = [...consolas, buscarPlataforma(consola)?.tambien];
  if (!posibles.some((id) => platforms.includes(id))) return `No está en ${nombre}.`;
  return stock > 0 ? `En ${nombre} no se puede ${buscarOpcion("jugadores", jugadores).motivo}.` : "No tiene stock.";
};
