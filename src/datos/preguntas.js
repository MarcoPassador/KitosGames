import { precio } from "../utiles/formato";
import { FAMILIAS } from "./familias";
import { buscarCategoria, MARCAS } from "./plataformas";

const DIBUJOS_MARCA = { pc: "monitor", playstation: "mandoClaro", xbox: "mando", nintendo: "portatil" };
const DIBUJOS_FAMILIA = { aventuras: "mapa", nivel: "pocion", pensar: "bloques", reflejos: "rayo" };

const MODOS = [
  { id: "corto", nombre: "Modo corto", dibujo: "moneda", total: 7 },
  { id: "largo", nombre: "Modo largo", dibujo: "monedas", total: 11 },
];

const ELEGIR_MODO = {
  escena: "jardin",
  titulo: "¿Cómo querés jugar?",
  detalle: "Con 7 preguntas, o con 11 y un mapa.",
  opciones: MODOS,
};

const CONSOLA = {
  id: "consola",
  escena: "bosque",
  titulo: "¿Dónde vas a jugar?",
  opciones: MARCAS.map(({ id, nombre }) => ({ id, nombre, dibujo: DIBUJOS_MARCA[id] })),
};

const JUGADORES = {
  id: "jugadores",
  escena: "pueblo",
  titulo: "¿Con quién vas a jugar?",
  opciones: [
    { id: "solo", nombre: "Por mi cuenta", dibujo: "persona", motivo: "jugar por tu cuenta" },
    { id: "sillon", nombre: "En el sillón", dibujo: "sillon", motivo: "jugar de a dos en el sillón" },
    { id: "online", nombre: "Online", dibujo: "mundo", motivo: "jugar online" },
  ],
};

const MUNDOS = [
  { id: "fantasia", nombre: "Fantasía", dibujo: "castillo", motivo: "un mundo de fantasía" },
  { id: "ciencia", nombre: "Ciencia ficción", dibujo: "cohete", motivo: "ciencia ficción" },
  { id: "real", nombre: "Realista", dibujo: "ciudad", motivo: "un mundo realista" },
  { id: "colorido", nombre: "Colorido", dibujo: "paleta", motivo: "un mundo colorido" },
];

// El id de cada gusto es el grupo de afinidades del juego que lo responde, y "peso", cuánto importa
export const GUSTOS = [
  {
    id: "seek",
    peso: 4,
    escena: "cueva",
    titulo: "¿Qué estás buscando?",
    opciones: [
      { id: "accion", nombre: "Acción", dibujo: "espadas", motivo: "acción" },
      { id: "historia", nombre: "Una historia", dibujo: "libro", motivo: "una buena historia" },
      { id: "explorar", nombre: "Explorar", dibujo: "brujula", motivo: "explorar" },
      { id: "pensar", nombre: "Pensar", dibujo: "foco", motivo: "pensar" },
    ],
  },
  {
    id: "challenge",
    peso: 3,
    escena: "montana",
    titulo: "¿Qué tan difícil lo querés?",
    opciones: [
      { id: "tranquilo", nombre: "Tranquilo", dibujo: "taza", motivo: "algo tranquilo" },
      { id: "equilibrado", nombre: "Equilibrado", dibujo: "balanza", motivo: "una dificultad equilibrada" },
      { id: "desafio", nombre: "Un desafío", dibujo: "calavera", motivo: "un desafío" },
    ],
  },
  {
    id: "length",
    peso: 2,
    escena: "desierto",
    titulo: "¿Cuánto tiempo le vas a dar?",
    opciones: [
      { id: "rato", nombre: "Ratos cortos", dibujo: "reloj", motivo: "partidas cortas" },
      { id: "semanas", nombre: "Unas semanas", dibujo: "calendario", motivo: "algo para unas semanas" },
      { id: "meses", nombre: "Varios meses", dibujo: "estrella", motivo: "un juego para meses" },
    ],
  },
  {
    id: "world",
    peso: 3,
    escena: "playa",
    titulo: "¿A qué mundo querés ir?",
    opciones: MUNDOS,
  },
];

const PRESUPUESTO = {
  id: "presupuesto",
  escena: "castillo",
  titulo: "¿Cuánto querés gastar?",
  opciones: [40, 60, Infinity].map((maximo, i) => ({
    id: ["hasta40", "hasta60", "sinlimite"][i],
    nombre: maximo === Infinity ? "Sin límite" : `Hasta ${precio(maximo)}`,
    dibujo: ["moneda", "monedas", "gema"][i],
    maximo,
  })),
};

// "distintaDe" saca de las opciones lo que ya se eligió en esa pregunta
const AFINAR = [
  {
    id: "familia",
    escena: "biblioteca",
    titulo: "¿Qué te tira más?",
    opciones: FAMILIAS.map(({ id, nombre }) => ({ id, nombre, dibujo: DIBUJOS_FAMILIA[id] })),
  },
  {
    id: "otroMundo",
    distintaDe: "world",
    escena: "cristales",
    titulo: "¿Qué otro mundo te gusta?",
    opciones: [...MUNDOS, { id: "ninguno", nombre: "Ninguno más", dibujo: "cruz" }],
  },
  {
    id: "epoca",
    escena: "ruinas",
    titulo: "¿Nuevo o clásico?",
    opciones: [
      { id: "nuevo", nombre: "Desde 2022", dibujo: "estrella", desde: 2022, hasta: Infinity },
      { id: "medio", nombre: "De 2018 a 2021", dibujo: "disco", desde: 2018, hasta: 2021 },
      { id: "clasico", nombre: "Antes de 2018", dibujo: "cartucho", desde: 0, hasta: 2017 },
      { id: "igual", nombre: "Me da igual", dibujo: "dado" },
    ],
  },
  {
    id: "evitar",
    distintaDe: "seek",
    escena: "pantano",
    titulo: "¿Qué preferís evitar?",
    opciones: [
      { id: "accion", nombre: "Mucha acción", dibujo: "espadas", detalle: "tiene poca acción" },
      { id: "historia", nombre: "Mucha historia", dibujo: "libro", detalle: "tiene poca historia" },
      { id: "explorar", nombre: "Explorar mucho", dibujo: "brujula", detalle: "se explora poco" },
      { id: "pensar", nombre: "Pensar mucho", dibujo: "foco", detalle: "no exige pensar mucho" },
      { id: "nada", nombre: "Nada", dibujo: "cruz" },
    ],
  },
];

const COFRE = {
  escena: "torre",
  titulo: "¡Encontré tu juego! Está en el cofre.",
  opciones: [{ id: "cofre", nombre: "Abrir el cofre" }],
};

const PREGUNTAS = [CONSOLA, JUGADORES, ...GUSTOS, PRESUPUESTO, ...AFINAR];

export const SIN_EMPEZAR = { modo: "", respuestas: [] };

const buscarModo = (modo) => MODOS.find(({ id }) => id === modo);

// Solo Nintendo pregunta el modelo
const consolasDe = (id) => MARCAS.find((marca) => marca.id === id && id === "nintendo")?.consolas;

export const nombrar = (respuestas) =>
  Object.fromEntries(respuestas.map((respuesta, i) => [PREGUNTAS[i].id, respuesta]));

export const buscarOpcion = (pregunta, respuesta) =>
  PREGUNTAS.find(({ id }) => id === pregunta).opciones.find(({ id }) => id === respuesta);

export const contarRespuesta = (respuestas, i) => {
  const { id, titulo } = PREGUNTAS[i];
  const { nombre } = id === "consola" ? buscarCategoria(respuestas[i]) : buscarOpcion(id, respuestas[i]);
  return `${titulo} ${nombre}`;
};

const opcionesDe = ({ opciones, distintaDe }, respuestas) =>
  opciones.filter(({ id }) => !distintaDe || id !== nombrar(respuestas)[distintaDe]);

export const estaCompleta = ({ modo, respuestas }) => respuestas.length === buscarModo(modo)?.total;

export const esLarga = ({ modo }) => modo === "largo";

export const recortarACorta = (respuestas) => respuestas.slice(0, buscarModo("corto").total);

const leerRespuestas = (texto, total) => {
  const respuestas = [];
  for (const parte of texto.split("-").slice(0, total)) {
    const valida = respuestas.length
      ? opcionesDe(PREGUNTAS[respuestas.length], respuestas).some(({ id }) => id === parte)
      : buscarCategoria(parte);
    if (!valida) break;
    respuestas.push(parte);
    if (consolasDe(parte)) break;
  }
  return respuestas;
};

// Los links anteriores a los dos modos no dicen cuál es: son del corto
export const leerPartida = (modo, texto) => {
  const { id, total } = buscarModo(modo) ?? { total: buscarModo("corto").total };
  const respuestas = leerRespuestas(texto, total);
  return { modo: id ?? (respuestas.length ? "corto" : ""), respuestas };
};

export const buscarPregunta = (partida) => {
  const { modo, respuestas } = partida;
  if (!modo) return ELEGIR_MODO;
  if (estaCompleta(partida)) return COFRE;

  const { total } = buscarModo(modo);
  const consolas = consolasDe(respuestas[0]);
  if (consolas) {
    const dibujo = DIBUJOS_MARCA[respuestas[0]];
    return {
      ...CONSOLA,
      numero: 1,
      total,
      titulo: "¿Cuál tenés?",
      opciones: consolas.map((consola) => ({ ...consola, dibujo })),
    };
  }
  const pregunta = PREGUNTAS[respuestas.length];
  return { ...pregunta, numero: respuestas.length + 1, total, opciones: opcionesDe(pregunta, respuestas) };
};

export const responder = ({ modo, respuestas }, id) => {
  if (!modo) return { modo: id, respuestas };
  return { modo, respuestas: consolasDe(respuestas[0]) ? [id] : [...respuestas, id] };
};

export const volver = ({ modo, respuestas }) =>
  respuestas.length ? { modo, respuestas: respuestas.slice(0, -1) } : SIN_EMPEZAR;
