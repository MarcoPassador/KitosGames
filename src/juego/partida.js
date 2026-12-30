import { buscarPisada, crearHeroe, direccionHacia, mover } from "./heroe";

export const TIEMPOS = { entrada: 0.45, victoria: 0.6, apertura: 0.9, salida: 0.3, golpe: 0.3 };

const VELOCIDAD = 78;
const VELOCIDAD_SOLO = 125;
const DISTANCIA_ENTRADA = 24;
const PIE = 4;

// Reglas del juego, sin pantalla: entrada -> jugar -> victoria -> salida -> espera
export const crearPartida = ({ alPisar, alElegir, alFallar }) => {
  const partida = { escena: null, fase: "espera", tiempo: 0, golpe: 0, heroe: crearHeroe() };
  const { heroe } = partida;
  let empuje = { x: 0, y: 0 };
  let destino = null;
  let pisada = -1;

  const pasarA = (fase) => {
    partida.fase = fase;
    partida.tiempo = 0;
  };

  const elegir = () => {
    destino = null;
    partida.golpe = 0;
    pasarA("victoria");
  };

  const caminar = (dt, mundo) => {
    const fuerza = Math.hypot(empuje.x, empuje.y);
    const meta = mundo.baldosas[destino];

    if (fuerza) {
      destino = null;
      mover(heroe, { x: empuje.x / fuerza, y: empuje.y / fuerza }, VELOCIDAD * dt, mundo);
    } else if (meta) {
      const direccion = direccionHacia(heroe, meta);
      const distancia = mundo.quieto ? direccion.falta : Math.min(direccion.falta, VELOCIDAD_SOLO * dt);
      if (direccion.falta > 0.5) mover(heroe, direccion, distancia, mundo);
      else elegir();
    } else {
      heroe.andado = 0;
    }

    const nueva = buscarPisada(heroe, mundo.baldosas);
    if (nueva !== pisada) {
      pisada = nueva;
      alPisar(nueva);
    }
  };

  const FASES = {
    espera: () => {},
    entrada: (dt, { alto, quieto }) => {
      if (!quieto) {
        const distancia = (DISTANCIA_ENTRADA / TIEMPOS.entrada) * dt;
        heroe.y = Math.max(alto - PIE, heroe.y - distancia);
        heroe.andado += distancia;
      }
      if (partida.tiempo >= TIEMPOS.entrada) pasarA("jugar");
    },
    jugar: caminar,
    victoria: () => {
      const duracion = partida.escena === "torre" ? TIEMPOS.apertura : TIEMPOS.victoria;
      if (partida.tiempo >= duracion) pasarA("salida");
    },
    salida: () => {
      if (partida.tiempo < TIEMPOS.salida) return;
      pasarA("espera");
      alElegir(pisada);
    },
  };

  return Object.assign(partida, {
    entrar(escena, { ancho, alto, quieto }) {
      partida.escena = escena;
      partida.golpe = 0;
      Object.assign(heroe, { x: ancho / 2, y: quieto ? alto - PIE : alto + 18, mira: "arriba", andado: 0 });
      destino = null;
      pisada = -1;
      alPisar(-1);
      pasarA("entrada");
    },
    avanzar(dt, mundo) {
      partida.tiempo += dt;
      partida.golpe = Math.max(0, partida.golpe - dt);
      FASES[partida.fase](dt, mundo);
    },
    empujar(x, y) {
      empuje = { x, y };
    },
    caminarA(indice) {
      if (partida.fase === "entrada" || partida.fase === "jugar") destino = indice;
    },
    espada() {
      if (partida.fase !== "jugar") return;
      if (pisada >= 0) {
        elegir();
        return;
      }
      partida.golpe = TIEMPOS.golpe;
      alFallar();
    },
  });
};
