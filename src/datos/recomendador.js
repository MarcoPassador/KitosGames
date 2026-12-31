import { buscarFamilia } from "./familias";
import { buscarCategoria, buscarPlataforma } from "./plataformas";
import { buscarOpcion, GUSTOS, nombrar } from "./preguntas";

const SUGERIDOS = 3;

// La afinidad va de 0 (lo contrario) a 3 (justo eso). Estos son los puntos que da cada valor
const PUNTOS = [-5, -1, 3, 4];
const PUNTOS_EVITAR = [4, 0, -8, -12];
const PUNTOS_FAMILIA = 6;
const PUNTOS_EPOCA = 6;
const CUMPLE = 2;
const PESO_MODO = 3;

const sumar = (afinidades) => Object.values(afinidades).reduce((suma, valor) => suma + valor, 0);

// Cada pregunta del modo largo suma puntos y, si el juego cumple, un detalle para mostrar
const AFINAR = {
  familia: ({ genre }, { familia }) => {
    const { id, nombre } = buscarFamilia(genre) ?? {};
    return id === familia ? { puntos: PUNTOS_FAMILIA, detalle: `es para ${nombre.toLowerCase()}` } : { puntos: 0 };
  },
  otroMundo: ({ traits }, { world, otroMundo }) => {
    if (otroMundo === "ninguno") return { puntos: (traits.world[world] ?? 0) - sumar(traits.world) };
    const afinidad = traits.world[otroMundo] ?? 0;
    const { motivo } = buscarOpcion("otroMundo", otroMundo);
    return { puntos: PUNTOS[afinidad], detalle: afinidad >= CUMPLE && `también tiene ${motivo}` };
  },
  epoca: ({ year }, { epoca }) => {
    const { desde, hasta } = buscarOpcion("epoca", epoca);
    return year >= desde && year <= hasta ? { puntos: PUNTOS_EPOCA, detalle: `es de ${year}` } : { puntos: 0 };
  },
  evitar: ({ traits }, { evitar }) => {
    if (evitar === "nada") return { puntos: 0 };
    const afinidad = traits.seek[evitar] ?? 0;
    return { puntos: PUNTOS_EVITAR[afinidad], detalle: !afinidad && buscarOpcion("evitar", evitar).detalle };
  },
};

// "without" lista las consolas en las que un modo no está
const seJuegaEn = ({ platforms, without }, modo, consola) =>
  platforms.includes(consola) && !without?.[modo]?.includes(consola);

// Todos los que se pueden jugar así, del mejor al peor. Acepta una partida a medio responder
export const ordenar = (juegos, respuestas) => {
  const elegido = nombrar(respuestas);
  const { consola, jugadores } = elegido;
  const { consolas } = buscarCategoria(consola);
  const anterior = buscarPlataforma(consola)?.tambien;
  const maximo = buscarOpcion("presupuesto", elegido.presupuesto)?.maximo ?? Infinity;
  const gustos = GUSTOS.filter(({ id }) => elegido[id]);
  const afinar = Object.keys(AFINAR).filter((pregunta) => elegido[pregunta]);

  const evaluar = (juego) => {
    const motivos = jugadores ? [buscarOpcion("jugadores", jugadores).motivo] : [];
    let puntos = jugadores ? PESO_MODO * PUNTOS[juego.players[jugadores]] : 0;
    let sobrante = 0;
    let fallas = 0;

    for (const { id, peso } of gustos) {
      const { [elegido[id]]: afinidad = 0, ...otras } = juego.traits[id];
      puntos += peso * PUNTOS[afinidad];
      sobrante += peso * sumar(otras);
      if (!afinidad) fallas++;
      if (afinidad >= CUMPLE) motivos.push(buscarOpcion(id, elegido[id]).motivo);
    }

    const ajustes = afinar.map((pregunta) => AFINAR[pregunta](juego, elegido));

    return {
      juego,
      motivos,
      detalles: ajustes.map(({ detalle }) => detalle).filter(Boolean),
      puntos: puntos + ajustes.reduce((suma, ajuste) => suma + ajuste.puntos, 0),
      sobrante,
      cumple: juego.traits.seek[elegido.seek] >= CUMPLE,
      desentona: afinar.length > 0 && fallas > 1,
      seExcede: juego.price > maximo,
      versiones: [...consolas, anterior].filter((id) => seJuegaEn(juego, jugadores, id)),
    };
  };

  return juegos
    .filter(({ stock, traits, players }) => traits && stock > 0 && (!jugadores || players[jugadores]))
    .map(evaluar)
    .filter(({ versiones }) => versiones.length)
    .sort(
      (a, b) =>
        a.seExcede - b.seExcede ||
        b.cumple - a.cumple ||
        a.desentona - b.desentona ||
        b.puntos - a.puntos ||
        a.sobrante - b.sobrante
    );
};

export const recomendar = (juegos, respuestas) => ordenar(juegos, respuestas).slice(0, SUGERIDOS);
