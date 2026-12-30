import juegos from "./juegos.json";

export const traerJuegos = async () =>
  juegos.map((juego) => ({ ...juego, img: import.meta.env.BASE_URL + juego.img }));

export const crearOrden = async () => `local-${Date.now()}`;
