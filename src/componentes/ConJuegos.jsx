import { useJuegos } from "../contextos/JuegosContext";
import { Aviso } from "./Aviso";

const ConJuegos = ({ children }) => {
  const { situacion, reintentar } = useJuegos();

  if (situacion === "cargando") {
    return (
      <Aviso>
        <p>Cargando juegos...</p>
      </Aviso>
    );
  }

  if (situacion === "error") {
    return (
      <Aviso>
        <h2>No pudimos cargar los juegos</h2>
        <p>Revisá tu conexión y volvé a intentar.</p>
        <button className="counterCart" onClick={reintentar}>
          Reintentar
        </button>
      </Aviso>
    );
  }

  return children;
};

export default ConJuegos;
