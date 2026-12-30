const ESPERA = 6000;

const traerLocal = () => import("./local");

const traerOrigen = () => (import.meta.env.DEV ? traerLocal() : import("./firebase"));

const conLimite = (promesa) => {
  let reloj;
  const limite = new Promise((_, rechazar) => {
    reloj = setTimeout(() => rechazar(new Error("Tiempo agotado")), ESPERA);
  });
  return Promise.race([promesa, limite]).finally(() => clearTimeout(reloj));
};

export const traerJuegos = async () => {
  try {
    const juegos = await conLimite(traerOrigen().then((datos) => datos.traerJuegos()));
    if (juegos.length > 0) return juegos;
  } catch {
    // Si Firebase no responde, el catálogo sale de la copia local
  }
  return (await traerLocal()).traerJuegos();
};

export const crearOrden = async (orden) => (await traerOrigen()).crearOrden(orden);
