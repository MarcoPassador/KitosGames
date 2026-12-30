import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { buscarPlataforma } from "../datos/plataformas";

const Plataforma = ({ id }) => {
  const plataforma = buscarPlataforma(id);

  if (!plataforma) return null;

  return (
    <span className="plataforma">
      <FontAwesomeIcon icon={plataforma.icono} />
      {plataforma.nombre}
    </span>
  );
};

export default Plataforma;
