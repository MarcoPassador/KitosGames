import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
import { AvisoVacio } from "../componentes/Aviso";
import ConJuegos from "../componentes/ConJuegos";
import Portada from "../componentes/Portada";
import { useCarrito } from "../contextos/CarritoContext";
import { precio } from "../utiles/formato";
import { useTitulo } from "../utiles/useTitulo";

const Carrito = () => {
  const { renglones, total, quitar, vaciar } = useCarrito();
  useTitulo("Carrito");

  return (
    <div className="angosto">
      <h1 className="titulo">Carrito de compras</h1>
      <ConJuegos>
        {renglones.length === 0 ? (
          <AvisoVacio>Tu carrito está vacío</AvisoVacio>
        ) : (
          <>
            <ul className="renglones">
              {renglones.map((juego) => (
                <li className="renglon" key={juego.id}>
                  <Portada className="renglon_portada" juego={juego} tamanos="72px" />
                  <div className="renglon_datos">
                    <h2 className="renglon_nombre">
                      <Link to={`/detalle/${juego.id}`}>{juego.name}</Link>
                    </h2>
                    <p>
                      {juego.cantidad} x {precio(juego.price)}
                    </p>
                  </div>
                  <p className="renglon_subtotal">{precio(juego.subtotal)}</p>
                  <button
                    className="renglon_quitar"
                    aria-label={`Quitar ${juego.name}`}
                    onClick={() => quitar(juego.id)}
                  >
                    <FontAwesomeIcon icon={faXmark} />
                  </button>
                </li>
              ))}
            </ul>
            <p className="total">
              Total <strong>{precio(total)}</strong>
            </p>
            <div className="acciones">
              <button className="boton boton-linea" onClick={vaciar}>
                Vaciar carrito
              </button>
              <Link className="boton" to="/checkout">
                Finalizar compra
              </Link>
            </div>
          </>
        )}
      </ConJuegos>
    </div>
  );
};

export default Carrito;
