import { ALTO_HEROE, elegirPose } from "./heroe";
import { TIEMPOS } from "./partida";
import { apoyar, dibujo } from "./pintor";

const TELON = "#071618";
const CHISPA = "#ffc53d";
const CHISPAS = 8;

const pintarMago = (pincel, { mago, quieto }, ahora) => {
  const x = mago.x + mago.ancho / 2;
  const y = mago.y + mago.alto;
  const flota = quieto ? 0 : Math.round(Math.sin(ahora / 420));
  pincel.fillStyle = "rgb(0 0 0 / 0.3)";
  pincel.fillRect(Math.round(x) - 8, Math.round(y) - 1, 17, 2);
  apoyar(pincel, "mago", x, y - 1 + flota);
};

const pintarCofre = (pincel, { fase, tiempo }, [baldosa]) => {
  if (!baldosa) return;
  const abierto = fase === "salida" || fase === "espera" || (fase === "victoria" && tiempo > 0.35);
  apoyar(pincel, abierto ? "cofreAbierto" : "cofre", baldosa.x + baldosa.ancho / 2, baldosa.y - 9);
};

const pintarChispas = (pincel, x, y, tiempo) => {
  const radio = 5 + tiempo * 26;
  pincel.fillStyle = CHISPA;
  for (let i = 0; i < CHISPAS; i++) {
    const angulo = (i * 2 * Math.PI) / CHISPAS;
    pincel.fillRect(Math.round(x + Math.cos(angulo) * radio), Math.round(y + Math.sin(angulo) * radio), 2, 2);
  }
};

const pintarHeroe = (pincel, { fase, tiempo, golpe, heroe }, { quieto }) => {
  const triunfa = fase === "victoria" || fase === "salida" || golpe > 0;
  if (!triunfa) {
    apoyar(pincel, elegirPose(heroe), heroe.x, heroe.y, heroe.mira === "lado" && heroe.espejo);
    return;
  }
  const x = Math.round(heroe.x) + 3;
  const y = Math.round(heroe.y) - ALTO_HEROE - 10;
  apoyar(pincel, "triunfo", heroe.x, heroe.y);
  pincel.drawImage(dibujo("espada"), x, y);
  if (fase === "victoria" && !quieto) pintarChispas(pincel, x + 3, y + 4, tiempo);
};

const pintarTelon = (pincel, { fase, tiempo, heroe }, { ancho, alto, quieto }) => {
  const abierto =
    { entrada: tiempo / TIEMPOS.entrada, salida: 1 - tiempo / TIEMPOS.salida, espera: 0 }[fase] ?? 1;
  if (abierto >= 1) return;

  const radio = quieto ? 0 : Math.max(0, abierto) * Math.hypot(ancho, alto);
  pincel.fillStyle = TELON;
  for (let y = 0; y < alto; y += 2) {
    const medio = Math.sqrt(Math.max(0, radio ** 2 - (y - heroe.y + 9) ** 2));
    const izquierda = Math.round((heroe.x - medio) / 2) * 2;
    const derecha = Math.round((heroe.x + medio) / 2) * 2;
    pincel.fillRect(0, y, Math.max(0, izquierda), 2);
    pincel.fillRect(derecha, y, Math.max(0, ancho - derecha), 2);
  }
};

export const pintarActores = (pincel, partida, mundo, ahora) => {
  pincel.clearRect(0, 0, mundo.ancho, mundo.alto);
  if (partida.escena === "torre") pintarCofre(pincel, partida, mundo.baldosas);
  pintarMago(pincel, mundo, ahora);
  pintarHeroe(pincel, partida, mundo);
  pintarTelon(pincel, partida, mundo);
};
