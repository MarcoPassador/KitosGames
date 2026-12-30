import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router";
import { useCarrito } from "../contextos/CarritoContext";

const IconoCarrito = () => {
  const cantidad = useCarrito().renglones.length;

  return (
    <NavLink to="/carrito" className="header_carrito" aria-label={`Carrito, juegos: ${cantidad}`}>
      <FontAwesomeIcon icon={faCartShopping} />
      {cantidad > 0 && <span className="header_cantidad">{cantidad}</span>}
    </NavLink>
  );
};

export default IconoCarrito;
