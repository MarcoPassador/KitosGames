import { useRef } from "react";
import { Link } from "react-router";
import { useCarrito } from "../contextos/CarritoContext";

const BotonCarrito = ({ juego: { id, name, stock }, cantidad = 1, texto, className = "" }) => {
  const { agregar, estaEnCarrito } = useCarrito();
  const recienAgregado = useRef(false);

  if (!stock) return <p className={`sin-stock ${className}`}>Sin stock</p>;

  if (estaEnCarrito(id)) {
    // El botón desaparece al usarlo: el foco pasa al link que lo reemplaza
    const enfocar = (link) => {
      if (link && recienAgregado.current) {
        link.focus();
        recienAgregado.current = false;
      }
    };
    return (
      <Link className={`boton boton-agregado ${className}`} to="/carrito" ref={enfocar}>
        Ver en el carrito
      </Link>
    );
  }

  return (
    <button
      className={`boton ${className}`}
      aria-label={`${texto}: ${name}`}
      onClick={() => {
        recienAgregado.current = true;
        agregar(id, cantidad);
      }}
    >
      {texto}
    </button>
  );
};

export default BotonCarrito;
