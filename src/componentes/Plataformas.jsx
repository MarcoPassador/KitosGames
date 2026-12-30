import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { MARCAS, PLATAFORMAS } from "../datos/plataformas";

const Plataformas = ({ ids, porMarca = false }) => {
  const visibles = porMarca
    ? MARCAS.filter(({ consolas }) => consolas.some(({ id }) => ids.includes(id)))
    : PLATAFORMAS.filter(({ id }) => ids.includes(id));

  return (
    <ul className="plataformas" aria-label="Plataformas">
      {visibles.map(({ id, nombre, icono }) => (
        <li key={id} title={porMarca ? nombre : undefined}>
          <FontAwesomeIcon icon={icono} />
          <span className={porMarca ? "oculto" : undefined}>{nombre}</span>
        </li>
      ))}
    </ul>
  );
};

export default Plataformas;
