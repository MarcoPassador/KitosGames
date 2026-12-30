import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { NavLink } from "react-router";
import { useCarrito } from "../contextos/CarritoContext";

const IconoCarrito = () => {
  const { unidades } = useCarrito();

  return (
    <NavLink to="/carrito" className="header_carrito" aria-label={`Carrito, unidades: ${unidades}`}>
      <FontAwesomeIcon icon={faCartShopping} />
      {unidades > 0 && <span className="header_cantidad">{unidades}</span>}
    </NavLink>
  );
};

export default IconoCarrito;
