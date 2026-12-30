import {
  faBolt,
  faBookOpen,
  faCity,
  faCompass,
  faDragon,
  faMugHot,
  faSkull,
  faStopwatch,
} from "@fortawesome/free-solid-svg-icons";
import { buscarPlataforma, PLATAFORMAS } from "./plataformas";

const SUGERIDOS = 3;

// Cada juego tiene en "traits" un valor de -2 (primera opción) a 2 (segunda) por rasgo
const GUSTOS = [
  {
    rasgo: "challenge",
    titulo: "¿Cómo la querés pasar?",
    opciones: [
      { id: "relax", nombre: "Relajarme", icono: faMugHot, motivo: "algo para relajarte" },
      { id: "desafio", nombre: "Un desafío", icono: faSkull, motivo: "un desafío" },
    ],
  },
  {
    rasgo: "length",
    titulo: "¿Cuánto tiempo le vas a dar?",
    opciones: [
      { id: "corta", nombre: "Partidas cortas", icono: faStopwatch, motivo: "partidas cortas" },
      { id: "larga", nombre: "Una historia larga", icono: faBookOpen, motivo: "una historia larga" },
    ],
  },
  {
    rasgo: "action",
    titulo: "¿A qué ritmo?",
    opciones: [
      { id: "explorar", nombre: "Pensar y explorar", icono: faCompass, motivo: "tiempo para explorar" },
      { id: "accion", nombre: "Acción sin pausa", icono: faBolt, motivo: "acción sin pausa" },
    ],
  },
  {
    rasgo: "setting",
    titulo: "¿En qué mundo?",
    opciones: [
      { id: "fantasia", nombre: "Uno de fantasía", icono: faDragon, motivo: "un mundo de fantasía" },
      { id: "real", nombre: "Uno más real", icono: faCity, motivo: "un mundo más real" },
    ],
  },
];

export const PREGUNTAS = [{ titulo: "¿Dónde jugás?", opciones: PLATAFORMAS }, ...GUSTOS];

export const leerRespuestas = (texto) => {
  const partes = texto.split("-");
  const invalida = PREGUNTAS.findIndex(({ opciones }, i) => !opciones.some(({ id }) => id === partes[i]));
  return partes.slice(0, invalida < 0 ? PREGUNTAS.length : invalida);
};

const evaluar = (juego, gustos) => {
  const motivos = [];
  let puntos = 0;

  GUSTOS.forEach(({ rasgo, opciones }, i) => {
    const elegida = opciones.findIndex(({ id }) => id === gustos[i]);
    const valor = juego.traits[rasgo] * (elegida === 0 ? -1 : 1);
    puntos += valor;
    if (valor > 0) motivos.push(opciones[elegida].motivo);
  });

  return { juego, motivos, puntos };
};

export const recomendar = (juegos, [plataforma, ...gustos]) => {
  const { id, tambien } = buscarPlataforma(plataforma);

  return juegos
    .filter(({ stock, traits }) => traits && stock > 0)
    .map((juego) => ({
      ...evaluar(juego, gustos),
      version: [id, tambien].find((consola) => juego.platforms.includes(consola)),
    }))
    .filter(({ version }) => version)
    .sort((a, b) => b.motivos.length - a.motivos.length || b.puntos - a.puntos)
    .slice(0, SUGERIDOS);
};
