import { Link } from "react-router";

export const Aviso = ({ children }) => (
  <div className="aviso" role="status">
    {children}
  </div>
);

export const AvisoVacio = ({ children }) => (
  <Aviso>
    <h2>{children}</h2>
    <Link className="counterCart" to="/">
      Ver todos los juegos
    </Link>
  </Aviso>
);
