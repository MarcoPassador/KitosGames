import { apoyar, dibujo } from "./dibujos";
import { pintarEscena } from "./escenas";

const VELOCIDAD = 78;
const ENTRADA = 0.45;
const VICTORIA = 0.6;
const APERTURA = 0.9;
const SALIDA = 0.3;
const GOLPE = 0.3;
const ALTO_HEROE = 21;

const limitar = (valor, minimo, maximo) => Math.max(minimo, Math.min(maximo, valor));

const quieto = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Todo se calcula en píxeles del dibujo; "escala" los lleva a la pantalla
export const crearMotor = ({ escenario, fondo, actores, alPisar, alElegir, alFallar }) => {
  const pincelFondo = fondo.getContext("2d");
  const pincel = actores.getContext("2d");
  const heroe = { x: 0, y: 0, mira: "abajo", espejo: false, andado: 0 };
  let escena = null;
  let escala = 3;
  let ancho = 0;
  let alto = 0;
  let fase = "espera";
  let tiempo = 0;
  let empuje = { x: 0, y: 0 };
  let destino = null;
  let pisada = -1;
  let golpe = 0;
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

  const baldosas = () => [...escenario.querySelectorAll("[data-baldosa]")].map(medir);

  const pasarA = (nueva) => {
    fase = nueva;
    tiempo = 0;
  };

  const ajustar = () => {
    const { clientWidth, clientHeight } = escenario;
    const proporcion = ancho ? { x: heroe.x / ancho, y: heroe.y / alto } : null;
    escala = parseInt(getComputedStyle(escenario).getPropertyValue("--pixel"));
    ancho = Math.ceil(clientWidth / escala);
    alto = Math.ceil(clientHeight / escala);
    for (const lienzo of [fondo, actores]) {
      lienzo.width = ancho;
      lienzo.height = alto;
      lienzo.style.width = `${ancho * escala}px`;
      lienzo.style.height = `${alto * escala}px`;
    }
    if (proporcion) {
      heroe.x = proporcion.x * ancho;
      heroe.y = proporcion.y * alto;
    }
    if (escena) pintarEscena(pincelFondo, escena, ancho, alto);
  };

  const mirar = (x, y) => {
    if (Math.abs(x) > Math.abs(y)) {
      heroe.mira = "lado";
      heroe.espejo = x < 0;
    } else {
      heroe.mira = y < 0 ? "arriba" : "abajo";
    }
  };

  const avanzar = (x, y, distancia) => {
    const techo = medir(escenario.querySelector("[data-mago]"));
    mirar(x, y);
    heroe.andado += distancia;
    heroe.x = limitar(heroe.x + x * distancia, 10, ancho - 10);
    heroe.y = limitar(heroe.y + y * distancia, techo.y + techo.alto + ALTO_HEROE, alto - 3);
  };

  const elegir = () => {
    destino = null;
    golpe = 0;
    pasarA("victoria");
  };

  const caminar = (dt) => {
    const lista = baldosas();
    const fuerza = Math.hypot(empuje.x, empuje.y);

    if (fuerza) {
      destino = null;
      avanzar(empuje.x / fuerza, empuje.y / fuerza, VELOCIDAD * dt);
    } else if (destino !== null && lista[destino]) {
      const meta = lista[destino];
      const x = meta.x + meta.ancho / 2 - heroe.x;
      const y = meta.y + meta.alto / 2 + 5 - heroe.y;
      const falta = Math.hypot(x, y);
      const distancia = quieto() ? falta : Math.min(falta, VELOCIDAD * 1.6 * dt);
      if (falta > 0.5) avanzar(x / falta, y / falta, distancia);
      else elegir();
    } else {
      heroe.andado = 0;
    }

    const nueva = lista.findIndex(
      (b) => heroe.x >= b.x && heroe.x <= b.x + b.ancho && heroe.y >= b.y && heroe.y <= b.y + b.alto + 2
    );
    if (nueva !== pisada) {
      pisada = nueva;
      alPisar(nueva);
    }
  };

  const avanzarFase = (dt) => {
    tiempo += dt;
    golpe = Math.max(0, golpe - dt);

    if (fase === "entrada") {
      if (!quieto()) {
        heroe.y = Math.max(alto - 4, heroe.y - (24 / ENTRADA) * dt);
        heroe.andado += (24 / ENTRADA) * dt;
      }
      if (tiempo >= ENTRADA) pasarA("jugar");
    } else if (fase === "jugar") {
      caminar(dt);
    } else if (fase === "victoria" && tiempo >= (escena === "torre" ? APERTURA : VICTORIA)) {
      pasarA("salida");
    } else if (fase === "salida" && tiempo >= SALIDA) {
      pasarA("espera");
      alElegir(pisada);
    }
  };

  const pintarEspada = (frente) => {
    const imagen = dibujo("espada");
    const x = Math.round(heroe.x) + 4;
    const y = Math.round(heroe.y) - ALTO_HEROE - 10;
    if (frente) pincel.drawImage(imagen, x - 1, y);
    if (fase !== "victoria" || quieto()) return;

    pincel.fillStyle = "#ffc53d";
    for (let i = 0; i < 8; i++) {
      const angulo = (i * Math.PI) / 4;
      const radio = 5 + tiempo * 26;
      pincel.fillRect(Math.round(x + 2 + Math.cos(angulo) * radio), Math.round(y + 4 + Math.sin(angulo) * radio), 2, 2);
    }
  };

  const pintarHeroe = () => {
    const triunfa = fase === "victoria" || fase === "salida" || golpe > 0;
    if (triunfa) {
      apoyar(pincel, "triunfo", heroe.x, heroe.y);
      pintarEspada(true);
      return;
    }
    const paso = heroe.andado ? 1 + (Math.floor(heroe.andado / 7) % 2) : "";
    apoyar(pincel, heroe.mira + paso, heroe.x, heroe.y, heroe.mira === "lado" && heroe.espejo);
  };

  const pintarMago = (ahora) => {
    const lugar = medir(escenario.querySelector("[data-mago]"));
    const flota = quieto() ? 0 : Math.round(Math.sin(ahora / 420));
    const x = lugar.x + lugar.ancho / 2;
    const y = lugar.y + lugar.alto;
    pincel.fillStyle = "rgb(0 0 0 / 0.3)";
    pincel.fillRect(Math.round(x) - 8, Math.round(y) - 1, 17, 2);
    apoyar(pincel, "mago", x, y - 1 + flota);
  };

  const pintarCofre = () => {
    const [lugar] = baldosas();
    const abierto = fase === "salida" || fase === "espera" || (fase === "victoria" && tiempo > 0.35);
    if (lugar) apoyar(pincel, abierto ? "cofreAbierto" : "cofre", lugar.x + lugar.ancho / 2, lugar.y - 9);
  };

  const pintarTelon = () => {
    const avance = { entrada: tiempo / ENTRADA, salida: 1 - tiempo / SALIDA, espera: 0 }[fase] ?? 1;
    if (avance >= 1) return;
    const radio = quieto() ? 0 : Math.max(0, avance) * Math.hypot(ancho, alto);
    pincel.fillStyle = "#071618";
    for (let y = 0; y < alto; y += 2) {
      const medio = Math.sqrt(Math.max(0, radio ** 2 - (y - heroe.y + 9) ** 2));
      const izquierda = Math.round((heroe.x - medio) / 2) * 2;
      const derecha = Math.round((heroe.x + medio) / 2) * 2;
      pincel.fillRect(0, y, Math.max(0, izquierda), 2);
      pincel.fillRect(derecha, y, Math.max(0, ancho - derecha), 2);
    }
  };

  const latir = (ahora) => {
    cuadro = requestAnimationFrame(latir);
    const dt = Math.min(ahora - ultimo, 50) / 1000;
    ultimo = ahora;
    if (!escena) return;
    avanzarFase(dt);
    pincel.clearRect(0, 0, ancho, alto);
    if (escena === "torre") pintarCofre();
    pintarMago(ahora);
    pintarHeroe();
    pintarTelon();
  };

  const observador = new ResizeObserver(ajustar);
  observador.observe(escenario);
  ajustar();
  cuadro = requestAnimationFrame(latir);

  return {
    entrar(nueva) {
      escena = nueva;
      ajustar();
      heroe.x = ancho / 2;
      heroe.y = quieto() ? alto - 4 : alto + 18;
      heroe.mira = "arriba";
      destino = null;
      golpe = 0;
      pisada = -1;
      alPisar(-1);
      heroe.andado = 0;
      pasarA("entrada");
    },
    empujar(x, y) {
      empuje = { x, y };
    },
    caminarA(indice) {
      if (fase === "entrada" || fase === "jugar") destino = indice;
    },
    espada() {
      if (fase !== "jugar") return;
      if (pisada >= 0) {
        elegir();
        return;
      }
      golpe = GOLPE;
      alFallar();
    },
    destruir() {
      cancelAnimationFrame(cuadro);
      observador.disconnect();
    },
  };
};
