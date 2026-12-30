import { faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// Con aria-disabled, el botón conserva el foco al llegar al tope
const Paso = ({ icono, etiqueta, inactivo, alTocar }) => (
  <button type="button" aria-label={etiqueta} aria-disabled={inactivo} onClick={() => !inactivo && alTocar()}>
    <FontAwesomeIcon icon={icono} />
  </button>
);

const Cantidad = ({ valor, maximo, cambiar, de }) => (
  <div className="cantidad" role="group" aria-label={de ? `Cantidad de ${de}` : "Cantidad"}>
    <Paso icono={faMinus} etiqueta="Restar uno" inactivo={valor <= 1} alTocar={() => cambiar(valor - 1)} />
    <span aria-live="polite">{valor}</span>
    <Paso icono={faPlus} etiqueta="Sumar uno" inactivo={valor >= maximo} alTocar={() => cambiar(valor + 1)} />
  </div>
);

export default Cantidad;
