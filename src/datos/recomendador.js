import { precio } from "../utiles/formato";
import { buscarCategoria, buscarPlataforma, MARCAS } from "./plataformas";

const SUGERIDOS = 3;

// La afinidad va de 0 (lo contrario) a 3 (justo eso). Estos son los puntos que da cada valor
const PUNTOS = [-5, -1, 3, 4];
const CUMPLE = 2;
const PESO_MODO = 3;
const DIBUJOS = { pc: "monitor", playstation: "mandoClaro", xbox: "mando", nintendo: "portatil" };

// Solo Nintendo pregunta el modelo
const consolasDe = (id) => MARCAS.find((marca) => marca.id === id && id === "nintendo")?.consolas;

const CONSOLA = {
  escena: "bosque",
  titulo: "¿Dónde vas a jugar?",
  opciones: MARCAS.map(({ id, nombre }) => ({ id, nombre, dibujo: DIBUJOS[id] })),
};

const JUGADORES = {
  escena: "pueblo",
  titulo: "¿Con quién vas a jugar?",
  opciones: [
    { id: "solo", nombre: "Por mi cuenta", dibujo: "persona", motivo: "jugar por tu cuenta" },
    { id: "sillon", nombre: "En el sillón", dibujo: "sillon", motivo: "jugar de a dos en el sillón" },
    { id: "online", nombre: "Online", dibujo: "mundo", motivo: "jugar online" },
  ],
};

// "rasgo" es el grupo de afinidades del juego que responde la pregunta, y "peso", cuánto importa
const GUSTOS = [
  {
    rasgo: "seek",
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
    rasgo: "challenge",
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
    rasgo: "length",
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
    rasgo: "world",
    peso: 3,
    escena: "playa",
    titulo: "¿A qué mundo querés ir?",
    opciones: [
      { id: "fantasia", nombre: "Fantasía", dibujo: "castillo", motivo: "un mundo de fantasía" },
      { id: "ciencia", nombre: "Ciencia ficción", dibujo: "cohete", motivo: "ciencia ficción" },
      { id: "real", nombre: "Realista", dibujo: "ciudad", motivo: "un mundo realista" },
      { id: "colorido", nombre: "Colorido", dibujo: "paleta", motivo: "un mundo colorido" },
    ],
  },
];

const PRESUPUESTO = {
  escena: "castillo",
  titulo: "¿Cuánto querés gastar?",
  opciones: [5000, 7000, Infinity].map((maximo, i) => ({
    id: ["hasta5000", "hasta7000", "sinlimite"][i],
    nombre: maximo === Infinity ? "Sin límite" : `Hasta ${precio(maximo)}`,
    dibujo: ["moneda", "monedas", "gema"][i],
    maximo,
  })),
};

const COFRE = {
  escena: "torre",
  titulo: "¡Encontré tu juego! Está en el cofre.",
  opciones: [{ id: "cofre", nombre: "Abrir el cofre" }],
};

const PREGUNTAS = [CONSOLA, JUGADORES, ...GUSTOS, PRESUPUESTO];

export const TOTAL = PREGUNTAS.length;

export const estaCompleta = (respuestas) => respuestas.length === TOTAL;

export const leerRespuestas = (texto) => {
  const partes = texto.split("-");
  if (consolasDe(partes[0])) return [partes[0]];

  const valida = ({ opciones }, i) =>
    i === 0 ? buscarCategoria(partes[0]) : opciones.some(({ id }) => id === partes[i]);
  const invalida = PREGUNTAS.findIndex((pregunta, i) => !valida(pregunta, i));
  return partes.slice(0, invalida < 0 ? TOTAL : invalida);
};

export const buscarPregunta = (respuestas) => {
  const consolas = consolasDe(respuestas[0]);
  if (consolas) {
    const dibujo = DIBUJOS[respuestas[0]];
    return {
      ...CONSOLA,
      numero: 1,
      titulo: "¿Cuál tenés?",
      opciones: consolas.map((consola) => ({ ...consola, dibujo })),
    };
  }
  if (estaCompleta(respuestas)) return COFRE;
  return { ...PREGUNTAS[respuestas.length], numero: respuestas.length + 1 };
};

export const responder = (respuestas, id) => (consolasDe(respuestas[0]) ? [id] : [...respuestas, id]);

// "without" lista las consolas en las que un modo no está
const seJuegaEn = ({ platforms, without }, modo, consola) =>
  platforms.includes(consola) && !without?.[modo]?.includes(consola);

export const recomendar = (juegos, [plataforma, jugadores, ...resto]) => {
  const { consolas } = buscarCategoria(plataforma);
  const anterior = buscarPlataforma(plataforma)?.tambien;
  const { motivo } = JUGADORES.opciones.find((opcion) => opcion.id === jugadores);
  const { maximo } = PRESUPUESTO.opciones.find((opcion) => opcion.id === resto.at(-1));

  const evaluar = (juego) => {
    const motivos = [motivo];
    let puntos = PESO_MODO * PUNTOS[juego.players[jugadores]];
    let sobrante = 0;

    GUSTOS.forEach(({ rasgo, peso, opciones }, i) => {
      const { [resto[i]]: afinidad = 0, ...otras } = juego.traits[rasgo];
      puntos += peso * PUNTOS[afinidad];
      sobrante += peso * Object.values(otras).reduce((suma, valor) => suma + valor, 0);
      if (afinidad >= CUMPLE) motivos.push(opciones.find((opcion) => opcion.id === resto[i]).motivo);
    });

    return {
      juego,
      motivos,
      puntos,
      sobrante,
      cumple: juego.traits.seek[resto[0]] >= CUMPLE,
      seExcede: juego.price > maximo,
      versiones: [...consolas, anterior].filter((consola) => seJuegaEn(juego, jugadores, consola)),
    };
  };

  return juegos
    .filter(({ stock, traits, players }) => traits && stock > 0 && players[jugadores])
    .map(evaluar)
    .filter(({ versiones }) => versiones.length)
    .sort(
      (a, b) =>
        a.seExcede - b.seExcede || b.cumple - a.cumple || b.puntos - a.puntos || a.sobrante - b.sobrante
    )
    .slice(0, SUGERIDOS);
};
