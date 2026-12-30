import { COLORES, leerDibujo } from "./dibujos";

const CONTORNO = "#15120f";

const hechos = new Map();

const armar = (nombre) => {
  const { filas, conContorno } = leerDibujo(nombre);
  const borde = conContorno ? 1 : 0;
  const lienzo = document.createElement("canvas");
  lienzo.width = Math.max(...filas.map((fila) => fila.length)) + borde * 2;
  lienzo.height = filas.length + borde * 2;
  const pincel = lienzo.getContext("2d");

  const recorrer = (dibujar) =>
    filas.forEach((fila, y) =>
      [...fila].forEach((letra, x) => COLORES[letra] && dibujar(x + borde, y + borde, COLORES[letra]))
    );

  if (borde) {
    pincel.fillStyle = CONTORNO;
    recorrer((x, y) => {
      pincel.fillRect(x - 1, y, 3, 1);
      pincel.fillRect(x, y - 1, 1, 3);
    });
  }
  recorrer((x, y, color) => {
    pincel.fillStyle = color;
    pincel.fillRect(x, y, 1, 1);
  });
  return lienzo;
};

export const dibujo = (nombre) => {
  if (!hechos.has(nombre)) hechos.set(nombre, armar(nombre));
  return hechos.get(nombre);
};

// Apoya el dibujo en (x, y): el punto medio de su base
export const apoyar = (pincel, nombre, x, y, espejo = false) => {
  const imagen = dibujo(nombre);
  pincel.save();
  pincel.translate(Math.round(x), Math.round(y - imagen.height));
  if (espejo) pincel.scale(-1, 1);
  pincel.drawImage(imagen, -Math.floor(imagen.width / 2), 0);
  pincel.restore();
};
