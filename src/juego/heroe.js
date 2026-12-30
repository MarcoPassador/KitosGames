export const ALTO_HEROE = 21;

const MARGEN = 10;
const LARGO_PASO = 7;

const limitar = (valor, minimo, maximo) => Math.max(minimo, Math.min(maximo, valor));

export const crearHeroe = () => ({ x: 0, y: 0, mira: "abajo", espejo: false, andado: 0 });

const mirar = (heroe, x, y) => {
  if (Math.abs(x) > Math.abs(y)) {
    heroe.mira = "lado";
    heroe.espejo = x < 0;
  } else {
    heroe.mira = y < 0 ? "arriba" : "abajo";
  }
};

export const mover = (heroe, { x, y }, distancia, { ancho, alto, techo }) => {
  mirar(heroe, x, y);
  heroe.andado += distancia;
  heroe.x = limitar(heroe.x + x * distancia, MARGEN, ancho - MARGEN);
  heroe.y = limitar(heroe.y + y * distancia, techo + ALTO_HEROE, alto - 3);
};

export const direccionHacia = (heroe, baldosa) => {
  const x = baldosa.x + baldosa.ancho / 2 - heroe.x;
  const y = baldosa.y + baldosa.alto / 2 + 5 - heroe.y;
  const falta = Math.hypot(x, y);
  return { x: x / (falta || 1), y: y / (falta || 1), falta };
};

export const buscarPisada = ({ x, y }, baldosas) =>
  baldosas.findIndex((b) => x >= b.x && x <= b.x + b.ancho && y >= b.y && y <= b.y + b.alto + 2);

export const elegirPose = ({ mira, andado }) =>
  andado ? `${mira}${1 + (Math.floor(andado / LARGO_PASO) % 2)}` : mira;
