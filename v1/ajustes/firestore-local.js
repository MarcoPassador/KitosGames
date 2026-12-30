import juegos from "./juegos.json";

// Reemplaza a Firestore en desarrollo: la 1.0 tampoco se conecta a la base
const documento = ({ id, ...datos } = {}) => ({ id, data: () => datos });

export const getFirestore = () => ({});
export const collection = () => ({ cumple: () => true });
export const where = (campo, _, valor) => (juego) => juego[campo] === valor;
export const query = (_, cumple) => ({ cumple });
export const getDocs = async ({ cumple }) => ({ docs: juegos.filter(cumple).map(documento) });
export const doc = (_, __, id) => id;
export const getDoc = async (id) => documento(juegos.find((juego) => juego.id === id));
export const addDoc = async () => ({ id: "local" });
