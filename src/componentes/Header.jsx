import { Link, NavLink } from "react-router";
import { PLATAFORMAS } from "../datos/plataformas";
import IconoCarrito from "./IconoCarrito";
import Logo from "./Logo";

const Header = () => (
  <header className="header">
    <div className="header_barra">
      <Link className="header_logo" to="/" aria-label="Kitos Games, inicio">
        <Logo />
      </Link>
      <nav className="menu" aria-label="Principal">
        <NavLink className="menu_link" to="/" end>
          Inicio
        </NavLink>
        {PLATAFORMAS.map(({ id, nombre }) => (
          <NavLink className="menu_link" to={`/juegos/${id}`} key={id}>
            {nombre}
          </NavLink>
        ))}
      </nav>
      <IconoCarrito />
    </div>
  </header>
);

export default Header;
