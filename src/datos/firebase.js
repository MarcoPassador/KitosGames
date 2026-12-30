import { collection, doc, getDocsFromServer, orderBy, query, runTransaction } from "firebase/firestore";
import { db } from "../firebase/config";

export const traerJuegos = async () => {
  const { docs } = await getDocsFromServer(query(collection(db, "catalogo"), orderBy("order")));
  return docs.map((juego) => ({ id: juego.id, ...juego.data() }));
};

// Sin conexión, addDoc deja la orden en espera y la envía después; una transacción falla en el momento
export const crearOrden = (numero, orden) =>
  runTransaction(db, async (transaccion) => {
    transaccion.set(doc(db, "ordenes", numero), orden);
  });
