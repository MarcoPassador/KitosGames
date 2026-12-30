import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { RUTAS_CATEGORIAS } from "./src/datos/plataformas.js";

const juegos = JSON.parse(readFileSync("src/datos/juegos.json", "utf8"));

const RUTAS = [
  "404",
  "carrito",
  "checkout",
  "jugar",
  "juegos",
  "juegos/index",
  ...RUTAS_CATEGORIAS.map((id) => `juegos/${id}`),
  ...juegos.map(({ id }) => `detalle/${id}`),
];

// GitHub Pages no conoce las rutas de React: cada dirección necesita su propio archivo
const paginas = () => {
  let salida;
  return {
    name: "paginas",
    apply: "build",
    configResolved(config) {
      salida = config.build.outDir;
    },
    closeBundle() {
      for (const ruta of RUTAS) {
        const archivo = join(salida, `${ruta}.html`);
        mkdirSync(dirname(archivo), { recursive: true });
        copyFileSync(join(salida, "index.html"), archivo);
      }
    },
  };
};

export default defineConfig({
  base: "/KitosGames/",
  plugins: [react(), paginas()],
  test: { include: ["src/**/*.test.js"] },
});
