import { useJuegos } from "../contextos/JuegosContext";
import { Aviso } from "./Aviso";

const ConJuegos = ({ children }) => {
  const { situacion, reintentar } = useJuegos();

  if (situacion === "cargando") {
    return (
      <Aviso>
        <p className="aviso_titulo">Cargando juegos...</p>
      </Aviso>
    );
  }

  if (situacion === "error") {
    return (
      <Aviso>
        <p className="aviso_titulo">No pudimos cargar los juegos</p>
        <p>Revisá tu conexión y volvé a intentar.</p>
        <button className="boton" onClick={reintentar}>
          Reintentar
        </button>
      </Aviso>
    );
  }

  return children;
};

export default ConJuegos;
