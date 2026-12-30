import { Link } from "react-router";
import { precio } from "../utiles/formato";
import BotonCarrito from "./BotonCarrito";
import Plataforma from "./Plataforma";

const TarjetaJuego = ({ juego, Titulo = "h3" }) => (
  <li className="tarjeta">
    <Link className="tarjeta_link" to={`/detalle/${juego.id}`}>
      <img className="tarjeta_portada" src={juego.img} alt="" loading="lazy" />
      <Titulo className="tarjeta_nombre">{juego.name}</Titulo>
    </Link>
    <Plataforma id={juego.category} />
    <p className="tarjeta_precio">{precio(juego.price)}</p>
    <BotonCarrito juego={juego} texto="Agregar" className="tarjeta_boton" />
  </li>
);

export default TarjetaJuego;
