import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router";
import { useCarrito } from "../contextos/CarritoContext";

const IconoCarrito = () => {
  const { renglones } = useCarrito();

  if (renglones.length === 0) return null;

  return (
    <div>
      <Link to="/carrito" className="cartIcon" aria-label={`Carrito, juegos: ${renglones.length}`}>
        <span className="cartnum">{renglones.length}</span>
        <FontAwesomeIcon icon={faCartShopping} size="3x" />{" "}
      </Link>
    </div>
  );
};

export default IconoCarrito;
