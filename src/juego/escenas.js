import { apoyar } from "./pintor";

export const ESCENAS = {
  jardin: { piso: "#7fb069", manchas: ["#91c07c", "#6f9f5a"], fondo: "#3f7a4a", decorado: ["columna", "arbol"] },
  bosque: { piso: "#5f9a4b", manchas: ["#6fae58", "#528a41"], fondo: "#2c5a30", decorado: ["arbol"] },
  pueblo: { piso: "#c2a06b", manchas: ["#d0b07d", "#ae8c58"], fondo: "#5f9a4b", decorado: ["casa", "arbol"] },
  cueva: { piso: "#4d4a66", manchas: ["#5b5877", "#413e58"], fondo: "#23213a", decorado: ["cristal"] },
  montana: { piso: "#c9d8e4", manchas: ["#e4eef5", "#b3c5d4"], fondo: "#7d95ab", decorado: ["pino"] },
  desierto: { piso: "#dcae62", manchas: ["#e8c07a", "#c99a50"], fondo: "#b0743c", decorado: ["cactus"] },
  playa: { piso: "#ead396", manchas: ["#f4e2b0", "#d9bf7e"], fondo: "#2f8fb0", decorado: ["palmera"] },
  castillo: { piso: "#6a6e7a", manchas: ["#767a87", "#5c606b"], fondo: "#33363f", decorado: ["columna"], losas: true },
  biblioteca: { piso: "#8c6844", manchas: ["#9a7550", "#7c5a39"], fondo: "#4a3222", decorado: ["estante"], losas: true },
  cristales: { piso: "#5a4b7a", manchas: ["#69598b", "#4c3e69"], fondo: "#2b1f45", decorado: ["cristal"] },
  ruinas: { piso: "#b7a883", manchas: ["#c6b893", "#a39471"], fondo: "#6f7f5a", decorado: ["columna", "cactus"] },
  pantano: { piso: "#5d6b46", manchas: ["#6c7a53", "#4f5c3a"], fondo: "#2b3a2f", decorado: ["arbol"] },
  torre: { piso: "#7a5236", manchas: ["#875d3f", "#6b462d"], fondo: "#3a2440", decorado: ["estante"], losas: true },
};

const FONDO = 26;
const PASO = 22;

const azar = (semilla) => () => {
  semilla = (semilla * 16807) % 2147483647;
  return semilla / 2147483647;
};

const pintarLosas = (pincel, ancho, alto, color) => {
  pincel.fillStyle = color;
  for (let y = FONDO; y < alto; y += 12) {
    pincel.fillRect(0, y, ancho, 1);
    for (let x = (y / 12) % 2 < 1 ? 0 : 12; x < ancho; x += 24) pincel.fillRect(x, y, 1, 12);
  }
};

export const pintarEscena = (pincel, nombre, ancho, alto) => {
  const { piso, manchas, fondo, decorado, losas } = ESCENAS[nombre];
  const siguiente = azar(nombre.length * 7919);

  pincel.fillStyle = piso;
  pincel.fillRect(0, 0, ancho, alto);
  if (losas) pintarLosas(pincel, ancho, alto, manchas[1]);

  for (let i = 0; i < (ancho * alto) / 260; i++) {
    const x = Math.floor(siguiente() * ancho);
    const y = Math.floor(siguiente() * alto);
    pincel.fillStyle = manchas[i % 2];
    pincel.fillRect(x, y, 3, 1);
    pincel.fillRect(x + 1, y - 1, 1, 1);
  }

  pincel.fillStyle = fondo;
  pincel.fillRect(0, 0, ancho, FONDO);
  for (let x = 0; x < ancho; x += 4) pincel.fillRect(x, FONDO, 4, Math.floor(siguiente() * 4));

  const poner = (i, x, y) => apoyar(pincel, decorado[i % decorado.length], x, y);
  const columnas = Math.floor(ancho / PASO);
  const inicio = (ancho - (columnas - 1) * PASO) / 2;
  for (let i = 0; i < columnas; i++) poner(i, inicio + i * PASO, FONDO + 2 + (i % 2) * 3);

  if (ancho > 180) {
    for (let y = FONDO + 26, i = 0; y < alto - 14; y += 24, i++) {
      poner(i, 9, y);
      poner(i + 1, ancho - 9, y);
    }
  }
  for (let i = 0; i < columnas; i++) {
    const x = inicio + i * PASO;
    if (Math.abs(x - ancho / 2) > 34) poner(i, x, alto + 4 + (i % 2) * 3);
  }
};
