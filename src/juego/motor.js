import { pintarActores } from "./actores";
import { pintarEscena } from "./escenas";
import { crearPartida } from "./partida";

const CUADRO_MAXIMO = 50;

const prefiereQuieto = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Conecta la partida con la página: mide, repite cada cuadro y pinta. Las medidas están en píxeles del dibujo
export const crearMotor = ({ escenario, fondo, actores, ...avisos }) => {
  const partida = crearPartida(avisos);
  const pincelFondo = fondo.getContext("2d");
  const pincelActores = actores.getContext("2d");
  const lugarMago = escenario.querySelector("[data-mago]");
  let escala = 1;
  let ancho = 0;
  let alto = 0;
  let ultimo = 0;
  let cuadro = 0;

  const medir = (elemento) => {
    const base = escenario.getBoundingClientRect();
    const { left, top, width, height } = elemento.getBoundingClientRect();
    return {
      x: (left - base.left) / escala,
      y: (top - base.top) / escala,
      ancho: width / escala,
      alto: height / escala,
    };
  };

  const mirarMundo = () => {
    const mago = medir(lugarMago);
    const baldosas = [...escenario.querySelectorAll("[data-baldosa]")].map(medir);
    return { ancho, alto, mago, techo: mago.y + mago.alto, baldosas, quieto: prefiereQuieto() };
  };

  const ajustar = () => {
    const { heroe, escena } = partida;
    const anterior = { ancho, alto };
    escala = parseInt(getComputedStyle(escenario).getPropertyValue("--pixel"));
    ancho = Math.ceil(escenario.clientWidth / escala);
    alto = Math.ceil(escenario.clientHeight / escala);

    for (const lienzo of [fondo, actores]) {
      lienzo.width = ancho;
      lienzo.height = alto;
      lienzo.style.width = `${ancho * escala}px`;
      lienzo.style.height = `${alto * escala}px`;
    }
    if (!escena) return;
    heroe.x *= ancho / anterior.ancho;
    heroe.y *= alto / anterior.alto;
    pintarEscena(pincelFondo, escena, ancho, alto);
  };

  const latir = (ahora) => {
    cuadro = requestAnimationFrame(latir);
    const dt = Math.min(ahora - ultimo, CUADRO_MAXIMO) / 1000;
    ultimo = ahora;
    if (!partida.escena) return;
    const mundo = mirarMundo();
    partida.avanzar(dt, mundo);
    pintarActores(pincelActores, partida, mundo, ahora);
  };

  const observador = new ResizeObserver(ajustar);
  observador.observe(escenario);
  ajustar();
  cuadro = requestAnimationFrame(latir);

  return {
    empujar: partida.empujar,
    caminarA: partida.caminarA,
    espada: partida.espada,
    entrar(escena) {
      ajustar();
      partida.entrar(escena, mirarMundo());
      pintarEscena(pincelFondo, escena, ancho, alto);
    },
    destruir() {
      cancelAnimationFrame(cuadro);
      observador.disconnect();
    },
  };
};
