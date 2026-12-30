import { useState } from "react";
import { Link } from "react-router";
import swal from "sweetalert";
import { useCarrito } from "../contextos/CarritoContext";

const ControlCompra = ({ juego: { id, name, stock } }) => {
  const { agregar, estaEnCarrito } = useCarrito();
  const [cantidad, setCantidad] = useState(1);

  if (!stock) return <i>Sin stock</i>;

  if (estaEnCarrito(id)) {
    return (
      <Link className="counterCart" to="/carrito">
        Ver en el carrito
      </Link>
    );
  }

  const agregarJuego = () => {
    agregar(id, cantidad);
    swal({ title: `${name} agregado al carrito`, icon: "success", button: "¡Genial!" });
  };

  return (
    <div className="counter">
      <div className="counterDiv">
        <button
          className="counterBtn"
          aria-label="Restar uno"
          onClick={() => setCantidad(Math.max(1, cantidad - 1))}
        >
          -
        </button>
        <span className="counterNum">{cantidad}</span>
        <button
          className="counterBtn"
          aria-label="Sumar uno"
          onClick={() => setCantidad(Math.min(stock, cantidad + 1))}
        >
          +
        </button>
      </div>
      <i>Stock:{stock}</i>
      <button className="counterCart" onClick={agregarJuego}>
        Agregar al carrito
      </button>
    </div>
  );
};

export default ControlCompra;
