import { readFileSync } from "node:fs";
import react from "@vitejs/plugin-react";
import { createServer } from "vite";
import { defineConfig } from "vitest/config";
import { paginas } from "./paginas.js";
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

// En desarrollo, la 1.0 tiene su propio servidor detrás del mismo puerto
const versionUno = () => ({
  name: "version-uno",
  apply: (_, { command }) => command === "serve" && !process.env.VITEST,
  async configureServer(servidor) {
    const v1 = await createServer({
      configFile: "v1/vite.config.js",
      server: { middlewareMode: true, hmr: { server: servidor.httpServer } },
    });
    servidor.middlewares.use((pedido, respuesta, seguir) =>
      /^\/KitosGames\/v1(\/|$|\?)/.test(pedido.url) ? v1.middlewares(pedido, respuesta, seguir) : seguir()
    );
    servidor.httpServer?.once("close", () => v1.close());
  },
});

export default defineConfig({
  base: process.env.VERCEL ? "/" : "/KitosGames/",
  plugins: [react(), paginas(RUTAS), versionUno()],
  test: { include: ["src/**/*.test.js"] },
});
