import juegos from "./juegos.json";

export const traerJuegos = async () => juegos;

export const crearOrden = async () => `local-${Date.now()}`;
