import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { paginas } from "../paginas.js";
import { CATEGORIAS, FICHAS } from "../src/version/rutas.js";
import { ajustes } from "./ajustes/ajustes.js";

const RUTAS = [
  "carrito",
  "checkout",
  ...Object.keys(CATEGORIAS).map((id) => `juegos/${id}`),
  ...Object.keys(FICHAS).map((id) => `detalle/${id}`),
];

export default defineConfig({
  root: fileURLToPath(new URL(".", import.meta.url)),
  base: process.env.VERCEL ? "/v1/" : "/KitosGames/v1/",
  plugins: [ajustes(), paginas(RUTAS)],
  resolve: { dedupe: ["react", "react-dom"] },
  build: {
    outDir: "../dist/v1",
    emptyOutDir: true,
  },
});
