import { useState } from "react";
import { Link } from "react-router";
import { AvisoVacio } from "../componentes/Aviso";
import ConJuegos from "../componentes/ConJuegos";
import { EsqueletoRenglones } from "../componentes/Esqueletos";
import Renglon from "../componentes/Renglon";
import { useCarrito } from "../contextos/CarritoContext";
import { precio } from "../utiles/formato";
import { useTitulo } from "../utiles/useTitulo";

const enfocar = (elemento) => elemento?.focus();

const Carrito = () => {
  const { items, renglones, total, cambiarCantidad, quitar, vaciar, restaurar } = useCarrito();
  const [quitado, setQuitado] = useState(null);
  useTitulo("Carrito");

  const deshacer = () => {
    restaurar(quitado.items);
    setQuitado(null);
  };

  return (
    <div className="angosto">
      <h1 className="titulo">Carrito de compras</h1>
      <ConJuegos esqueleto={items.length > 0 && <EsqueletoRenglones cantidad={items.length} />}>
        {quitado && (
          <div className="deshacer" key={quitado.texto}>
            <p role="status">{quitado.texto}</p>
            <button className="deshacer_boton" ref={enfocar} onClick={deshacer}>
              Deshacer
            </button>
          </div>
        )}
        {renglones.length === 0 ? (
          <AvisoVacio>Tu carrito está vacío</AvisoVacio>
        ) : (
          <>
            <ul className="renglones">
              {renglones.map((juego) => (
                <Renglon
                  key={juego.id}
                  juego={juego}
                  cambiar={(cantidad) => cambiarCantidad(juego.id, cantidad)}
                  quitar={() => {
                    setQuitado({ texto: `Quitaste ${juego.name}`, items });
                    quitar(juego.id);
                  }}
                />
              ))}
            </ul>
            <p className="total">
              Total <strong>{precio(total)}</strong>
            </p>
            <div className="acciones">
              <button
                className="boton boton-linea"
                onClick={() => {
                  setQuitado({ texto: "Vaciaste el carrito", items });
                  vaciar();
                }}
              >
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
