import { Link } from "react-router";
import { ETIQUETAS, explicarFalta, tieneEtiqueta } from "../datos/mapa";
import { nombrar } from "../datos/preguntas";
import { precio } from "../utiles/formato";
import Portada from "./Portada";

const LISTA = new Intl.ListFormat("es");

const PanelMapa = ({ juego, evaluado, puesto, respuestas, ver, verEtiqueta }) => {
  const elegidas = nombrar(respuestas);

  return (
    <div className="mapa_panel">
      <div className="mapa_juego">
        <Portada key={juego.id} juego={juego} tamanos="88px" />
        <div aria-live="polite">
          {puesto >= 0 && (
            <p className="maquina_dato">{puesto === 0 ? "El mago te recomienda" : "También te puede gustar"}</p>
          )}
          <h3>{juego.name}</h3>
          <p className="mapa_genero">
            {juego.genre}, {juego.year}
          </p>
          <p className="mapa_precio">{precio(juego.price)}</p>
        </div>
      </div>
      <p>
        {evaluado ? `Tiene lo que buscás: ${LISTA.format(evaluado.motivos)}.` : explicarFalta(juego, respuestas)}
        {evaluado?.seExcede && " Se pasa de tu presupuesto."}
      </p>
      <ul className="mapa_etiquetas" aria-label="Etiquetas">
        {ETIQUETAS.filter((etiqueta) => tieneEtiqueta(juego, etiqueta)).map(({ clave, nombre, grupo, valor }) => (
          <li key={clave}>
            <button
              data-tuya={elegidas[grupo] === valor || undefined}
              aria-pressed={ver === clave}
              onClick={() => verEtiqueta(ver === clave ? "" : clave)}
            >
              {nombre}
            </button>
          </li>
        ))}
      </ul>
      <Link className="boton" to={`/detalle/${juego.id}`} aria-label={`Ver juego: ${juego.name}`}>
        Ver juego
      </Link>
    </div>
  );
};

export default PanelMapa;
