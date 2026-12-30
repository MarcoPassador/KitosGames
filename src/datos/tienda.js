const ESPERA = 10000;

const origen = () => (import.meta.env.DEV ? import("./local") : import("./firebase"));

const conLimite = (promesa) => {
  let reloj;
  const limite = new Promise((_, rechazar) => {
    reloj = setTimeout(() => rechazar(new Error("Tiempo agotado")), ESPERA);
  });
  return Promise.race([promesa, limite]).finally(() => clearTimeout(reloj));
};

export const traerJuegos = () => conLimite(origen().then((datos) => datos.traerJuegos()));

export const crearOrden = async (orden) => (await origen()).crearOrden(orden);
