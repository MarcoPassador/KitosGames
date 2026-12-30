import { faHandPointer, faKeyboard, faUpDownLeftRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const JUGANDO = [
  { icono: faUpDownLeftRight, texto: "Mové la palanca y apretá Aceptar" },
  { icono: faHandPointer, texto: "O tocá tu respuesta en la pantalla" },
  { icono: faKeyboard, texto: "O usá las flechas y Enter", teclado: true },
];

const RESULTADO = [{ icono: faUpDownLeftRight, texto: "Mové la palanca y mirá otros juegos" }];

const Guia = ({ terminada }) => (
  <ul className="guia" aria-label="Cómo se juega">
    {(terminada ? RESULTADO : JUGANDO).map(({ icono, texto, teclado }) => (
      <li className={teclado ? "guia_teclado" : undefined} key={texto}>
        <FontAwesomeIcon icon={icono} />
        {texto}
      </li>
    ))}
  </ul>
);

export default Guia;
