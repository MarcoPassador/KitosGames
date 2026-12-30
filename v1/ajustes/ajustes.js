import { fileURLToPath } from "node:url";
import { transformWithOxc } from "vite";

const ruta = (relativa) => fileURLToPath(new URL(relativa, import.meta.url));

const CONEXION = ruta("../../src/firebase/config.js");
const BASE_LOCAL = ruta("./firestore-local.js");
const BASE_V1 = process.env.VERCEL ? "/v1" : "/KitosGames/v1";

const DEPENDENCIAS = [
  "react",
  "react-dom",
  "react/jsx-runtime",
  "react/jsx-dev-runtime",
  "react-router-dom",
  "sweetalert",
  "firebase/app",
];

// El código de 2022 no se toca: esto es todo lo que cambia al compilarlo
const CAMBIOS = {
  "src/App.js": [
    ["import './App.css';", "import './App.css';\nimport VersionV1 from '../ajustes/VersionV1';"],
    ["<BrowserRouter>", `<BrowserRouter basename='${BASE_V1}'>`],
    ["<Footer/>", "<Footer/><VersionV1/>"],
  ],
  // Las rutas relativas de las portadas solo funcionaban en Inicio
  "src/Components/Items/ItemlistContainer.js": [["img={item.img}", `img={'${BASE_V1}/' + item.img}`]],
  "src/Components/Items/ItemDetailContainer.js": [
    ["img={itemdet.img}", `img={itemdet.img && '${BASE_V1}/' + itemdet.img}`],
  ],
  // La original guardaba nombre, apellido y email en la base
  "src/Components/Checkout/Checkout.js": [
    ["await addDoc(orderRef, orden)", "{ id: Math.random().toString(36).slice(2, 12) }"],
  ],
};

const aplicar = (codigo, [original, nuevo]) => {
  if (!codigo.includes(original)) throw new Error(`No se encontró en la 1.0: ${original}`);
  return codigo.replace(original, () => nuevo);
};

export const ajustes = () => {
  let enDesarrollo;
  return {
    name: "ajustes-v1",
    enforce: "pre",
    config: () => ({ optimizeDeps: { entries: [], include: DEPENDENCIAS } }),
    configResolved({ command }) {
      enDesarrollo = command === "serve";
    },
    resolveId(pedido) {
      if (pedido.endsWith("/firebase/config")) return CONEXION;
      return enDesarrollo && pedido === "firebase/firestore" ? BASE_LOCAL : null;
    },
    transform(codigo, id) {
      const archivo = id.split("?")[0].split("/v1/")[1];
      if (!/^src\/.*\.js$/.test(archivo)) return null;
      const adaptado = (CAMBIOS[archivo] ?? []).reduce(aplicar, codigo);
      return transformWithOxc(adaptado, id, { lang: "jsx", jsx: { runtime: "automatic" } });
    },
  };
};
