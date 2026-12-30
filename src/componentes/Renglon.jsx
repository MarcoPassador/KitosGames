import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
import { precio } from "../utiles/formato";
import Cantidad from "./Cantidad";
import Portada from "./Portada";

const explicarTope = ({ cantidad, stock, ajustado }) => {
  if (ajustado) return stock === 1 ? "Queda 1: ajustamos la cantidad" : `Quedan ${stock}: ajustamos la cantidad`;
  if (cantidad < stock) return "";
  return stock === 1 ? "Es la última unidad" : "Es todo el stock";
};

const Renglon = ({ juego, cambiar, quitar }) => (
  <li className="renglon">
    <Portada className="renglon_portada" juego={juego} tamanos="72px" />
    <div className="renglon_datos">
      <h2 className="renglon_nombre">
        <Link to={`/detalle/${juego.id}`}>{juego.name}</Link>
      </h2>
      <p>{precio(juego.price)} c/u</p>
      <p className="renglon_tope" role="status">
        {explicarTope(juego)}
      </p>
    </div>
    <Cantidad valor={juego.cantidad} maximo={juego.stock} cambiar={cambiar} de={juego.name} />
    <p className="renglon_subtotal">{precio(juego.subtotal)}</p>
    <button className="renglon_quitar" aria-label={`Quitar ${juego.name}`} onClick={quitar}>
      <FontAwesomeIcon icon={faXmark} />
    </button>
  </li>
);

export default Renglon;
