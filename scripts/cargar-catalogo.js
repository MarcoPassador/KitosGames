import { readFileSync } from "node:fs";

const COLECCION = "catalogo";
const juegos = JSON.parse(readFileSync(new URL("../src/datos/juegos.json", import.meta.url), "utf8"));

const cargar = async () => {
  const { doc, terminate, writeBatch } = await import("firebase/firestore");
  const { db } = await import("../src/firebase/config.js");
  const lote = writeBatch(db);
  for (const { id, ...datos } of juegos) lote.set(doc(db, COLECCION, id), datos);
  try {
    await lote.commit();
  } finally {
    await terminate(db);
  }
};

console.table(juegos.map(({ id, name, price, stock }) => ({ id, name, price, stock })));

if (process.argv.includes("--escribir")) {
  await cargar();
  console.log(`Se escribieron ${juegos.length} juegos en "${COLECCION}".`);
} else {
  console.log(`Vista previa: ${juegos.length} juegos para "${COLECCION}". No se conectó a la base.`);
  console.log("Para escribirlos: npm run catalogo -- --escribir");
}
