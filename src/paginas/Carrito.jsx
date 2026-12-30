import { Link } from "react-router";
import { AvisoVacio } from "../componentes/Aviso";
import ConJuegos from "../componentes/ConJuegos";
import { useCarrito } from "../contextos/CarritoContext";

const Carrito = () => {
  const { renglones, total, quitar, vaciar } = useCarrito();

  return (
    <div className="cartDiv">
      <h2>Carrito de compras</h2>
      <ConJuegos>
        {renglones.length === 0 ? (
          <AvisoVacio>Tu carrito está vacío</AvisoVacio>
        ) : (
          <>
            {renglones.map((juego) => (
              <div className="cartItem" key={juego.id}>
                <img src={juego.img} alt="" />
                <div className="cartCont">
                  <h3>{juego.name}</h3>
                  <h4>Precio $ {juego.price}</h4>
                  <h4>Cantidad: {juego.cantidad}</h4>
                  <h4>Subtotal: $ {juego.subtotal}</h4>
                </div>
                <div className="btnCartDiv">
                  <button
                    className="btnCart"
                    aria-label={`Quitar ${juego.name}`}
                    onClick={() => quitar(juego.id)}
                  >
                    X
                  </button>
                </div>
              </div>
            ))}
            <h3>Total:$ {total}</h3>
            <div className="cartBtns">
              <button className="counterCart" onClick={vaciar}>
                Borrar todo
              </button>
              <Link className="finishCart" to="/checkout">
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
