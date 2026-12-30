import { faCaretLeft, faCaretRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { Link } from "react-router";
import { useJuegos } from "../contextos/JuegosContext";
import { PLATAFORMAS } from "../datos/plataformas";
import { precio } from "../utiles/formato";
import ConJuegos from "./ConJuegos";
import Pantalla from "./Pantalla";
import Plataformas from "./Plataformas";
import Portada from "./Portada";

const DESTACADOS = 5;

const Palanca = ({ lado }) => (
  <svg className="palanca" viewBox="0 0 120 124" aria-hidden="true">
    <ellipse className="palanca_base" cx="60" cy="102" rx="52" ry="18" />
    <ellipse className="palanca_goma" cx="60" cy="98" rx="24" ry="9" />
    <g className={`palanca_mango ${lado}`}>
      <path d="M55 40h10l2 58H53z" />
      <circle cx="60" cy="28" r="26" />
      <ellipse className="palanca_brillo" cx="51" cy="18" rx="8" ry="6" />
    </g>
  </svg>
);

const Destacado = ({ juego }) => (
  <article className="destacado" key={juego.id}>
    <Portada className="destacado_portada" juego={juego} tamanos="240px" conTexto />
    <div className="destacado_datos">
      <Plataformas ids={juego.platforms} />
      <h2 className="destacado_nombre">{juego.name}</h2>
      <p className="destacado_texto">{juego.detail.split(". ")[0]}.</p>
      <div className="destacado_compra">
        <span className="destacado_precio">{precio(juego.price)}</span>
        <Link className="boton" to={`/detalle/${juego.id}`} aria-label={`Ver juego: ${juego.name}`}>
          Ver juego
        </Link>
      </div>
    </div>
  </article>
);

const Arcade = () => {
  const { juegos } = useJuegos();
  const [{ indice, movimientos, lado }, setPalanca] = useState({ indice: 0, movimientos: 0, lado: "" });
  const destacados = juegos.slice(0, DESTACADOS);
  const juego = destacados[indice];

  const mover = (paso) =>
    setPalanca({
      indice: (indice + paso + destacados.length) % destacados.length,
      movimientos: movimientos + 1,
      lado: paso < 0 ? "palanca_mango-izquierda" : "palanca_mango-derecha",
    });

  return (
    <section className="arcade" aria-label="Juegos destacados">
      <h1 className="arcade_marquesina">Elegí tu próxima partida</h1>
      <Pantalla juego={juego} className="arcade_pantalla">
        <div className="arcade_juego" aria-live="polite">
          <ConJuegos>{juego && <Destacado juego={juego} />}</ConJuegos>
        </div>
      </Pantalla>
      <div className="arcade_tablero">
        <div className="arcade_control">
          <button
            className="arcade_flecha"
            aria-label="Juego anterior"
            disabled={destacados.length < 2}
            onClick={() => mover(-1)}
          >
            <FontAwesomeIcon icon={faCaretLeft} />
          </button>
          <Palanca key={movimientos} lado={lado} />
          <button
            className="arcade_flecha"
            aria-label="Juego siguiente"
            disabled={destacados.length < 2}
            onClick={() => mover(1)}
          >
            <FontAwesomeIcon icon={faCaretRight} />
          </button>
        </div>
        <ul className="arcade_botones">
          {PLATAFORMAS.map(({ id, nombre, icono }) => (
            <li key={id}>
              <Link className="arcade_boton" to={`/juegos/${id}`} aria-label={`Juegos de ${nombre}`}>
                <span className={`arcade_pulsador arcade_pulsador-${id}`}>
                  <FontAwesomeIcon icon={icono} />
                </span>
                {nombre}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Arcade;
