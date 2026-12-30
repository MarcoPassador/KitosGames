import { Link } from "react-router";
import logo from "../img/logo.png";
import IconoCarrito from "./IconoCarrito";

const SECCIONES = [
  { ruta: "/", nombre: "Inicio" },
  { ruta: "/juegos/pc", nombre: "Pc" },
  { ruta: "/juegos/ps4", nombre: "Ps4" },
  { ruta: "/juegos/xbox", nombre: "Xbox One" },
];

const Header = () => (
  <header className="headers">
    <div className="banner">
      <img src={logo} alt="Kitos Games" />
      <IconoCarrito />
    </div>
    <nav className="nave">
      <ul>
        {SECCIONES.map(({ ruta, nombre }) => (
          <li className="navlink" key={ruta}>
            <span>
              <Link to={ruta}>{nombre}</Link>
            </span>
          </li>
        ))}
      </ul>
    </nav>
  </header>
);

export default Header;
