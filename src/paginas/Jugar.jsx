import { Link } from "react-router";
import Maquina from "../componentes/Maquina";
import { useTitulo } from "../utiles/useTitulo";

const Jugar = () => {
  useTitulo("¿Qué juego hoy?");

  return (
    <>
      <nav className="migas" aria-label="Ubicación">
        <Link to="/">Inicio</Link> / <span aria-current="page">¿Qué juego hoy?</span>
      </nav>
      <Maquina />
    </>
  );
};

export default Jugar;
