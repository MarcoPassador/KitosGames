import {
  faArrowRotateLeft,
  faCaretLeft,
  faCaretRight,
  faCheck,
  faGamepad,
  faReply,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useJuegos } from "../contextos/JuegosContext";
import { PREGUNTAS, recomendar } from "../datos/recomendador";
import { useRespuestas } from "../utiles/useRespuestas";
import { AvisoVacio } from "./Aviso";
import ConJuegos from "./ConJuegos";
import Palanca from "./Palanca";
import Pantalla from "./Pantalla";
import Pregunta from "./Pregunta";
import Recomendacion from "./Recomendacion";

const PASOS = { ArrowLeft: -1, ArrowRight: 1 };

const Flecha = ({ icono, ...resto }) => (
  <button className="maquina_flecha" {...resto}>
    <FontAwesomeIcon icon={icono} />
  </button>
);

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
  const [respuestas, setRespuestas] = useRespuestas();
  const [palanca, setPalanca] = useState({ movimientos: 0, lado: "" });
  const [marca, setMarca] = useState({ partida: "", indice: 0 });
  const maquina = useRef(null);
  const refFoco = useRef(null);

  const lista = situacion === "listo";
  const partida = respuestas.join("-");
  const opciones = PREGUNTAS[respuestas.length]?.opciones;
  const sugeridos = opciones ? [] : recomendar(juegos, respuestas);
  const nombres = opciones ? opciones.map(({ nombre }) => nombre) : sugeridos.map(({ juego }) => juego.name);
  const marcada = marca.partida === partida ? marca.indice : 0;
  const juego = sugeridos[marcada]?.juego;

  const marcar = (indice) => setMarca({ partida, indice });

  const partidaVista = useRef(null);
  useEffect(() => {
    if (!lista) return;
    const { activeElement } = document;
    const cambio = partidaVista.current !== partida;
    const enUso = activeElement === document.body || maquina.current.contains(activeElement);
    const enOpciones = activeElement.matches(".pregunta_opcion");

    if (cambio ? enUso : enOpciones) refFoco.current?.focus({ preventScroll: true });
    if (cambio && partidaVista.current !== null) {
      maquina.current.querySelector(".pantalla").scrollIntoView({ block: "nearest" });
    }
    partidaVista.current = partida;
  }, [lista, partida, marcada]);

  // El segundo clic de un doble clic no responde la pregunta siguiente
  const responder = (id, evento) => {
    if (evento.detail < 2) setRespuestas([...respuestas, id]);
  };

  const mover = (paso) => {
    setPalanca({ movimientos: palanca.movimientos + 1, lado: paso < 0 ? "izquierda" : "derecha" });
    marcar((marcada + paso + nombres.length) % nombres.length);
  };

  const usarTeclado = (evento) => {
    const paso = PASOS[evento.key];
    if (evento.repeat && evento.key === "Enter") evento.preventDefault();
    if (!paso || !lista || nombres.length < 2 || evento.altKey || evento.ctrlKey || evento.metaKey) return;
    evento.preventDefault();
    mover(paso);
  };

  return (
    <section className="maquina" aria-labelledby="maquina-titulo" ref={maquina} onKeyDown={usarTeclado}>
      <h1 className="maquina_marquesina" id="maquina-titulo">
        ¿Qué juego hoy?
      </h1>
      <Pantalla juego={juego} className="maquina_pantalla">
        <ConJuegos>
          {opciones && (
            <Pregunta
              numero={respuestas.length}
              marcada={marcada}
              marcar={marcar}
              responder={responder}
              refFoco={refFoco}
            />
          )}
          {juego && (
            <Recomendacion
              key={partida}
              sugeridos={sugeridos}
              plataforma={respuestas[0]}
              marcada={marcada}
              marcar={marcar}
              refFoco={refFoco}
            />
          )}
          {!opciones && !juego && (
            <AvisoVacio Titulo="h2">No quedan juegos para esa plataforma</AvisoVacio>
          )}
        </ConJuegos>
      </Pantalla>
      <div className="maquina_tablero">
        <div className="maquina_control">
          <Flecha
            icono={faCaretLeft}
            aria-label="Palanca a la izquierda"
            disabled={!lista || nombres.length < 2}
            onClick={() => mover(-1)}
          />
          <Palanca key={palanca.movimientos} lado={palanca.lado} />
          <Flecha
            icono={faCaretRight}
            aria-label="Palanca a la derecha"
            disabled={!lista || nombres.length < 2}
            onClick={() => mover(1)}
          />
          <span className="oculto" role="status">
            {lista && nombres[marcada]}
          </span>
        </div>
        <div className="maquina_botones">
          {juego ? (
            <Link className="maquina_boton" to={`/detalle/${juego.id}`}>
              <Pulsador color="rojo" icono={faGamepad}>
                Ver juego
              </Pulsador>
            </Link>
          ) : (
            <button
              className="maquina_boton"
              disabled={!lista || !opciones}
              onClick={(evento) => responder(opciones[marcada].id, evento)}
            >
              <Pulsador color="rojo" icono={faCheck}>
                Elegir
              </Pulsador>
            </button>
          )}
          <button
            className="maquina_boton"
            disabled={!respuestas.length}
            onClick={() => setRespuestas(respuestas.slice(0, -1))}
          >
            <Pulsador color="amarillo" icono={faReply}>
              Volver
            </Pulsador>
          </button>
          <button className="maquina_boton" disabled={!respuestas.length} onClick={() => setRespuestas([])}>
            <Pulsador color="azul" icono={faArrowRotateLeft}>
              Reiniciar
            </Pulsador>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Maquina;
