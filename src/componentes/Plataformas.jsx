import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { PLATAFORMAS } from "../datos/plataformas";

const Plataformas = ({ ids, soloIconos = false }) => (
  <ul className="plataformas" aria-label="Plataformas">
    {PLATAFORMAS.filter(({ id }) => ids.includes(id)).map(({ id, nombre, icono }) => (
      <li key={id} title={soloIconos ? nombre : undefined}>
        <FontAwesomeIcon icon={icono} />
        <span className={soloIconos ? "oculto" : undefined}>{nombre}</span>
      </li>
    ))}
  </ul>
);

export default Plataformas;
