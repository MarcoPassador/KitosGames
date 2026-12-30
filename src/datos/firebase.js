import { addDoc, collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/config";

const juegos = collection(db, "juegos");

export const traerJuegos = async (categoria) => {
  const consulta = categoria ? query(juegos, where("category", "==", categoria)) : juegos;
  const { docs } = await getDocs(consulta);
  return docs.map((juego) => ({ id: juego.id, ...juego.data() }));
};

export const traerJuego = async (id) => {
  const juego = await getDoc(doc(juegos, id));
  return juego.exists() ? { id: juego.id, ...juego.data() } : undefined;
};

export const crearOrden = async (orden) => (await addDoc(collection(db, "ordenes"), orden)).id;
