import { faArrowRotateLeft, faCheck, faGamepad, faReply } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { lazy, Suspense, useEffect, useEffectEvent, useRef, useState } from "react";
import { Link } from "react-router";
import { useJuegos } from "../contextos/JuegosContext";
import {
  buscarPregunta,
  esLarga,
  estaCompleta,
  recortarACorta,
  responder,
  SIN_EMPEZAR,
  volver,
} from "../datos/preguntas";
import { recomendar } from "../datos/recomendador";
import { usePartida } from "../utiles/usePartida";
import { AvisoVacio } from "./Aviso";
import ConJuegos from "./ConJuegos";
import Escena from "./Escena";
import { EsqueletoMapa, EsqueletoRecomendacion } from "./Esqueletos";
import Guia from "./Guia";
import Palanca from "./Palanca";
import Pantalla from "./Pantalla";
import Proteger from "./Proteger";
import Recomendacion from "./Recomendacion";

const Mapa = lazy(() => import("./Mapa"));

const TECLAS = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  w: [0, -1],
  s: [0, 1],
  a: [-1, 0],
  d: [1, 0],
};

const estaEnUso = (maquina) => {
  const { activeElement } = document;
  return maquina.contains(activeElement) || activeElement.contains(maquina);
};

const Pulsador = ({ color, icono, children }) => (
  <>
    <span className={`maquina_pulsador maquina_pulsador-${color}`}>
      <FontAwesomeIcon icon={icono} />
    </span>
    {children}
  </>
);

const Maquina = () => {
  const { situacion, juegos } = useJuegos();
  const [partida, setPartida] = usePartida();
  const [cofre, setCofre] = useState("");
  const [pisada, setPisada] = useState(-1);
  const [marca, setMarca] = useState({ clave: "", indice: 0 });
  const maquina = useRef(null);
  const mapa = useRef(null);
  const palanca = useRef(null);
  const motor = useRef(null);
  const refFoco = useRef(null);
  const apretadas = useRef(new Set());
  const ladoAnterior = useRef(0);

  const { modo, respuestas } = partida;
  const completa = estaCompleta(partida);
  const clave = [modo, ...respuestas].join("-");
  const terminada = completa && cofre !== clave;
  // Solo el resultado necesita el catálogo: se puede jugar mientras llega
  const lista = !terminada || situacion === "listo";
  const sugeridos = terminada ? recomendar(juegos, respuestas) : [];
  const anterior = terminada && esLarga(partida) ? recomendar(juegos, recortarACorta(respuestas))[0]?.juego : null;
  const marcada = marca.clave === clave ? marca.indice : 0;
  const juego = sugeridos[marcada]?.juego;
  const conMapa = Boolean(juego) && esLarga(partida);

  const marcar = (indice) => setMarca({ clave, indice });

  const verMapa = () => {
    mapa.current.focus({ preventScroll: true });
    mapa.current.scrollIntoView();
  };

  const elegir = (id) => {
    if (completa) {
      setCofre("");
      return;
    }
    const nueva = responder(partida, id);
    if (estaCompleta(nueva)) setCofre([nueva.modo, ...nueva.respuestas].join("-"));
    setPartida(nueva);
  };

  const empujar = (x, y) => {
    palanca.current.style.setProperty("--x", x);
    palanca.current.style.setProperty("--y", y);
    motor.current?.empujar(x, y);

    const lado = Math.abs(x) > 0.5 ? Math.sign(x) : 0;
    if (lado && lado !== ladoAnterior.current && sugeridos.length > 1) {
      marcar((marcada + lado + sugeridos.length) % sugeridos.length);
    }
    ladoAnterior.current = lado;
  };

  const empujarConTeclas = () => {
    const suma = [...apretadas.current].reduce(([x, y], tecla) => [x + TECLAS[tecla][0], y + TECLAS[tecla][1]], [0, 0]);
    empujar(...suma);
  };

  const apretar = useEffectEvent((evento) => {
    const { activeElement } = document;
    if (!lista || !estaEnUso(maquina.current) || evento.altKey || evento.ctrlKey || evento.metaKey) return;

    const tecla = evento.key.length === 1 ? evento.key.toLowerCase() : evento.key;
    if (TECLAS[tecla] && (!terminada || TECLAS[tecla][0])) {
      evento.preventDefault();
      if (!terminada) maquina.current.querySelector(".escena").focus({ preventScroll: true });
      apretadas.current.add(tecla);
      empujarConTeclas();
    } else if ((tecla === "Enter" || tecla === " ") && !terminada && !activeElement.closest("a, button")) {
      evento.preventDefault();
      if (!evento.repeat) motor.current?.espada();
    }
  });

  const soltar = useEffectEvent((evento) => {
    const tecla = evento.key?.length === 1 ? evento.key.toLowerCase() : evento.key;
    if (evento.type === "blur") apretadas.current.clear();
    else if (!apretadas.current.delete(tecla)) return;
    empujarConTeclas();
  });

  useEffect(() => {
    const alApretar = (evento) => apretar(evento);
    const alSoltar = (evento) => soltar(evento);
    window.addEventListener("keydown", alApretar);
    window.addEventListener("keyup", alSoltar);
    window.addEventListener("blur", alSoltar);
    return () => {
      window.removeEventListener("keydown", alApretar);
      window.removeEventListener("keyup", alSoltar);
      window.removeEventListener("blur", alSoltar);
    };
  }, []);

  const momento = `${clave} ${terminada}`;
  const momentoVisto = useRef(null);
  useEffect(() => {
    if (!lista || momentoVisto.current === momento) return;
    if (estaEnUso(maquina.current)) {
      const foco = refFoco.current ?? maquina.current.querySelector(".escena");
      foco?.focus({ preventScroll: true });
    }
    const pantalla = maquina.current.querySelector(".pantalla");
    (terminada ? pantalla : maquina.current).scrollIntoView({ block: "nearest" });
    momentoVisto.current = momento;
  }, [lista, momento, terminada]);

  return (
    <>
      <section className="maquina" aria-labelledby="maquina-titulo" ref={maquina}>
        <h1 className="maquina_marquesina" id="maquina-titulo">
          ¿Qué juego hoy?
        </h1>
        <Pantalla juego={juego} className="maquina_pantalla">
          {terminada ? (
            <ConJuegos esqueleto={<EsqueletoRecomendacion />}>
              {juego ? (
                <Recomendacion
                  key={clave}
                  sugeridos={sugeridos}
                  plataforma={respuestas[0]}
                  anterior={anterior}
                  seguir={esLarga(partida) ? null : () => setPartida({ modo: "largo", respuestas })}
                  verMapa={conMapa ? verMapa : null}
                  marcada={marcada}
                  marcar={marcar}
                  refFoco={refFoco}
                />
              ) : (
                <AvisoVacio Titulo="h2">No quedan juegos para esa combinación</AvisoVacio>
              )}
            </ConJuegos>
          ) : (
            <Escena
              clave={clave}
              pregunta={buscarPregunta(partida)}
              motorRef={motor}
              pisada={pisada}
              alPisar={setPisada}
              alElegir={elegir}
            />
          )}
        </Pantalla>
        <div className="maquina_tablero">
          <Guia terminada={terminada} />
          <Palanca ref={palanca} empujar={empujar} />
          <span className="oculto" role="status">
            {juego?.name}
          </span>
          <div className="maquina_botones">
            {juego ? (
              <Link className="maquina_boton maquina_boton-principal" to={`/detalle/${juego.id}`}>
                <Pulsador color="rojo" icono={faGamepad}>
                  Ver juego
                </Pulsador>
              </Link>
            ) : (
              <button
                className="maquina_boton maquina_boton-principal"
                disabled={terminada || pisada < 0}
                onMouseDown={(evento) => evento.preventDefault()}
                onClick={() => motor.current.espada()}
              >
                <Pulsador color="rojo" icono={faCheck}>
                  Aceptar
                </Pulsador>
              </button>
            )}
            <button
              className="maquina_boton"
              disabled={!modo}
              onClick={() => setPartida(volver(partida))}
            >
              <Pulsador color="amarillo" icono={faReply}>
                Volver
              </Pulsador>
            </button>
            <button className="maquina_boton" disabled={!modo} onClick={() => setPartida(SIN_EMPEZAR)}>
              <Pulsador color="azul" icono={faArrowRotateLeft}>
                Reiniciar
              </Pulsador>
            </button>
          </div>
        </div>
      </section>
      {conMapa && (
        <section className="mapa" aria-label="Mapa de juegos" ref={mapa} tabIndex={-1}>
          <Proteger key={clave} aviso="No pudimos mostrar el mapa.">
            <Suspense fallback={<EsqueletoMapa />}>
              <Mapa juegos={juegos} respuestas={respuestas} />
            </Suspense>
          </Proteger>
        </section>
      )}
    </>
  );
};

export default Maquina;
