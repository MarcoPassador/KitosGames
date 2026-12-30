import datos from "./juegos.json";

const juegos = datos.map((juego) => ({
  ...juego,
  img: import.meta.env.BASE_URL + juego.img,
}));

export const traerJuegos = async (categoria) =>
  categoria ? juegos.filter((juego) => juego.category === categoria) : juegos;

export const traerJuego = async (id) => juegos.find((juego) => juego.id === id);

export const crearOrden = async () => `local-${Date.now()}`;
