import { Link } from "react-router";

export const Aviso = ({ children }) => (
  <div className="aviso" role="status">
    {children}
  </div>
);

export const AvisoVacio = ({ children, Titulo = "p" }) => (
  <Aviso>
    <Titulo className="aviso_titulo">{children}</Titulo>
    <Link className="boton" to="/juegos">
      Ver todos los juegos
    </Link>
  </Aviso>
);
