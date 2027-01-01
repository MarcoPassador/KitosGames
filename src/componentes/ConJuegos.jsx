import { useJuegos } from "../contextos/JuegosContext";
import { Aviso } from "./Aviso";

// Sin esqueleto, el contenido resuelve por su cuenta qué mostrar mientras carga
const ConJuegos = ({ esqueleto, children }) => {
  const { situacion, reintentar } = useJuegos();

  if (situacion === "cargando" && esqueleto) return esqueleto;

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
