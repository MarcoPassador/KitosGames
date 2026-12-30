const origen = import.meta.env.DEV ? import("./local") : import("./firebase");

export const traerJuegos = async (categoria) => (await origen).traerJuegos(categoria);

export const traerJuego = async (id) => (await origen).traerJuego(id);

export const crearOrden = async (orden) => (await origen).crearOrden(orden);
