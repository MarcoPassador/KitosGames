import { collection, doc, getDocsFromServer, orderBy, query, runTransaction } from "firebase/firestore";
import { db } from "../firebase/config";

export const traerJuegos = async () => {
  const { docs } = await getDocsFromServer(query(collection(db, "catalogo"), orderBy("order")));
  return docs.map((juego) => ({ id: juego.id, ...juego.data() }));
};

// Sin conexión, addDoc deja la orden en espera y la envía después; una transacción falla en el momento
export const crearOrden = async (orden) => {
  const referencia = doc(collection(db, "ordenes"));
  await runTransaction(db, async (transaccion) => transaccion.set(referencia, orden));
  return referencia.id;
};
