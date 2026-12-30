import { Link } from "react-router";
import ControlCompra from "./ControlCompra";

const TarjetaJuego = ({ juego }) => (
  <div className="itemDiv">
    <img src={juego.img} alt={`Portada de ${juego.name}`} />
    <h3>{juego.name}</h3>
    <p>$ {juego.price}</p>
    <ControlCompra juego={juego} />
    <Link className="detailLink" to={`/detalle/${juego.id}`} aria-label={`Ver más de ${juego.name}`}>
      Ver más
    </Link>
  </div>
);

export default TarjetaJuego;
