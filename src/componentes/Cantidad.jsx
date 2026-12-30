import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const Cantidad = ({ valor, maximo, cambiar }) => (
  <div className="cantidad" role="group" aria-label="Cantidad">
    <button aria-label="Restar uno" disabled={valor <= 1} onClick={() => cambiar(valor - 1)}>
      <FontAwesomeIcon icon={faMinus} />
    </button>
    <span aria-live="polite">{valor}</span>
    <button aria-label="Sumar uno" disabled={valor >= maximo} onClick={() => cambiar(valor + 1)}>
      <FontAwesomeIcon icon={faPlus} />
    </button>
  </div>
);

export default Cantidad;
