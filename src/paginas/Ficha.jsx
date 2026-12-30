import { useParams } from "react-router";
import { AvisoVacio } from "../componentes/Aviso";
import ConJuegos from "../componentes/ConJuegos";
import ControlCompra from "../componentes/ControlCompra";
import { useCarrito } from "../contextos/CarritoContext";
import { useJuegos } from "../contextos/JuegosContext";

const Detalle = ({ juego }) => {
  const { estaEnCarrito } = useCarrito();

  return (
    <div className="containerDetail">
      <div className="detailPage">
        <div className="itemDetail">
          <img src={juego.img} alt={`Portada de ${juego.name}`} />
          <div className="detailCont">
            <h2>{juego.name}</h2>
            <h4 className="detailPrice">$ {juego.price}</h4>
            <p>{juego.detail}</p>
            <div className={estaEnCarrito(juego.id) ? "comprado" : "counterDetail"}>
              <ControlCompra juego={juego} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Ficha = () => {
  const { id } = useParams();
  const { juegos } = useJuegos();
  const juego = juegos.find((otro) => otro.id === id);

  return (
    <ConJuegos>
      {juego ? <Detalle key={id} juego={juego} /> : <AvisoVacio>No encontramos ese juego</AvisoVacio>}
    </ConJuegos>
  );
};

export default Ficha;
