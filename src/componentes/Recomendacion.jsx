import { useState } from "react";
import { Link } from "react-router";
import { buscarPlataforma } from "../datos/plataformas";
import { precio } from "../utiles/formato";
import BotonCarrito from "./BotonCarrito";
import Portada from "./Portada";

const LISTA = new Intl.ListFormat("es");

const aclararVersion = (plataforma, versiones) => {
  const elegida = buscarPlataforma(plataforma);
  const nombres = LISTA.format(versiones.map((id) => buscarPlataforma(id).nombre));
  if (!elegida) return ` Disponible para ${nombres}.`;
  if (versiones.includes(plataforma)) return "";
  return ` Es la versión de ${nombres}, que funciona en tu ${elegida.nombre}.`;
};

const comparar = (anterior, { id, name }) =>
  anterior.id === id
    ? "Con siete respuestas ya era este. Las últimas cuatro lo confirman."
    : `Con siete respuestas era ${anterior.name}. Con once, gana ${name}.`;

const CopiarLink = () => {
  const [texto, setTexto] = useState("Copiar link del resultado");

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setTexto("Link copiado");
    } catch {
      setTexto("No se pudo copiar");
    }
  };

  return (
    <button className="recomendacion_link" onClick={copiar}>
      <span role="status">{texto}</span>
    </button>
  );
};

const Recomendacion = ({ sugeridos, plataforma, anterior, seguir, verMapa, marcada, marcar, refFoco }) => {
  const { juego, motivos, detalles, versiones, seExcede } = sugeridos[marcada];

  return (
    <div className="recomendacion">
      <Portada className="recomendacion_portada" key={juego.id} juego={juego} tamanos="240px" conTexto />
      <div className="recomendacion_datos">
        <h2 className="recomendacion_nombre" ref={refFoco} tabIndex={-1}>
          <span className="maquina_dato">
            {marcada === 0 ? "El mago te recomienda" : "También te puede gustar"}
          </span>
          {juego.name}
        </h2>
        <p className="recomendacion_motivo">
          Porque buscás {LISTA.format(motivos)}.
          {detalles.length > 0 && ` Además, ${LISTA.format(detalles)}.`}
          <span className="recomendacion_total">
            {aclararVersion(plataforma, versiones)}
            {seExcede && " Se pasa de tu presupuesto."}
          </span>
        </p>
        {anterior && marcada === 0 && <p className="recomendacion_comparada">{comparar(anterior, juego)}</p>}
        <p className="recomendacion_precio">{precio(juego.price)}</p>
        <div className="recomendacion_compra">
          <BotonCarrito key={juego.id} juego={juego} texto="Agregar al carrito" />
          <Link
            className="boton boton-linea"
            to={`/detalle/${juego.id}`}
            aria-label={`Ver juego: ${juego.name}`}
          >
            Ver juego
          </Link>
        </div>
        <div className="recomendacion_links">
          {seguir && (
            <button className="recomendacion_link" onClick={seguir}>
              Seguir con 4 preguntas más y ver el mapa
            </button>
          )}
          {verMapa && (
            <button className="recomendacion_link" onClick={verMapa}>
              Ver tu mapa de juegos
            </button>
          )}
          <CopiarLink />
        </div>
      </div>
      <ul className="recomendacion_sugeridos" aria-label="Juegos sugeridos">
        {sugeridos.map(({ juego: otro }, i) => (
          <li key={otro.id}>
            <button
              className="recomendacion_sugerido"
              aria-label={otro.name}
              aria-current={i === marcada}
              onClick={() => marcar(i)}
            >
              <Portada juego={otro} tamanos="64px" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Recomendacion;
