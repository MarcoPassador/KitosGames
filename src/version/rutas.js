// Las fichas de la 1.0 usan el id que les dio Firebase
export const FICHAS = {
  OQit3rE1Hn6zbrJkwBZr: "god-of-war",
  VNSZEP32pwiORjvjhto2: "elden-ring",
  kP7YiE1CXOhlOsoBR2Fh: "horizon-forbidden-west",
  r3cCufhXC9iNnimq71a9: "skyrim",
};

export const CATEGORIAS = {
  pc: ["pc"],
  ps4: ["ps4", "playstation", "ps5"],
  xbox: ["xbox", "xboxone", "xboxseries"],
};

const IGUALES = ["carrito", "checkout"];

const partir = (ruta) => ruta.split("/").filter(Boolean);

const clave = (objeto, cumple) => Object.keys(objeto).find((id) => cumple(objeto[id]));

export const enV1 = (ruta) => {
  const [pagina, id] = partir(ruta);
  if (IGUALES.includes(pagina)) return pagina;
  const equivalente =
    (pagina === "juegos" && clave(CATEGORIAS, (ids) => ids.includes(id))) ||
    (pagina === "detalle" && clave(FICHAS, (ficha) => ficha === id));
  return equivalente ? `${pagina}/${equivalente}` : "";
};

export const enV2 = (ruta) => {
  const [pagina, id] = partir(ruta);
  if (IGUALES.includes(pagina)) return pagina;
  if (pagina === "juegos" && Object.hasOwn(CATEGORIAS, id)) return `juegos/${id}`;
  if (pagina === "detalle" && Object.hasOwn(FICHAS, id)) return `detalle/${FICHAS[id]}`;
  return "";
};
