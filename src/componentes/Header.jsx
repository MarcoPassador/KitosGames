import { Link, NavLink, useMatch } from "react-router";
import { MARCAS } from "../datos/plataformas";
import IconoCarrito from "./IconoCarrito";
import Logo from "./Logo";

const Header = () => {
  const actual = useMatch("/juegos/:categoria")?.params.categoria;

  return (
    <header className="header">
      <div className="header_barra">
        <Link className="header_logo" to="/" aria-label="Kitos Games, inicio">
          <Logo />
        </Link>
        <nav className="menu" aria-label="Principal">
          <NavLink className="menu_link" to="/" end>
            Inicio
          </NavLink>
          {MARCAS.map(({ id, nombre, consolas }) => (
            <Link
              className="menu_link"
              to={`/juegos/${id}`}
              key={id}
              aria-current={id === actual || consolas.some((consola) => consola.id === actual) ? "page" : undefined}
            >
              {nombre}
            </Link>
          ))}
        </nav>
        <IconoCarrito />
      </div>
    </header>
  );
};

export default Header;
