import { Link } from "react-router";
import { precio } from "../utiles/formato";
import BotonCarrito from "./BotonCarrito";
import Plataformas from "./Plataformas";
import Portada from "./Portada";

const TarjetaJuego = ({ juego, Titulo = "h3" }) => (
  <li className="tarjeta">
    <Link className="tarjeta_link" to={`/detalle/${juego.id}`}>
      <Portada
        className="tarjeta_portada"
        juego={juego}
        tamanos="(min-width: 1296px) 284px, (min-width: 1000px) 22vw, (min-width: 640px) 31vw, 45vw"
        loading="lazy"
      />
      <Titulo className="tarjeta_nombre">{juego.name}</Titulo>
    </Link>
    <Plataformas ids={juego.platforms} soloIconos />
    <p className="tarjeta_precio">{precio(juego.price)}</p>
    <BotonCarrito juego={juego} texto="Agregar" className="tarjeta_boton" />
  </li>
);

export default TarjetaJuego;
