import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

// GitHub Pages no conoce las rutas de React: cada dirección necesita su propio archivo
export const paginas = (rutas) => {
  let salida;
  return {
    name: "paginas",
    apply: "build",
    configResolved({ root, build }) {
      salida = resolve(root, build.outDir);
    },
    closeBundle() {
      for (const ruta of rutas) {
        const archivo = resolve(salida, `${ruta}.html`);
        mkdirSync(dirname(archivo), { recursive: true });
        copyFileSync(resolve(salida, "index.html"), archivo);
      }
    },
  };
};
