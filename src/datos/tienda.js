const ESPERA_JUEGOS = 6000;
const ESPERA_ORDEN = 15000;

const traerLocal = () => import("./local");

const traerOrigen = () => (import.meta.env.DEV ? traerLocal() : import("./firebase"));

const conLimite = (promesa, espera) => {
  let reloj;
  const limite = new Promise((_, rechazar) => {
    reloj = setTimeout(() => rechazar(new Error("Tiempo agotado")), espera);
  });
  return Promise.race([promesa, limite]).finally(() => clearTimeout(reloj));
};

export const traerJuegos = async () => {
  try {
    const juegos = await conLimite(
      traerOrigen().then((datos) => datos.traerJuegos()),
      ESPERA_JUEGOS
    );
    if (juegos.length > 0) return juegos;
  } catch {
    // Si Firebase no responde, el catálogo sale de la copia local
  }
  return (await traerLocal()).traerJuegos();
};

export const crearOrden = (numero, orden) =>
  conLimite(
    traerOrigen().then((datos) => datos.crearOrden(numero, orden)),
    ESPERA_ORDEN
  );
