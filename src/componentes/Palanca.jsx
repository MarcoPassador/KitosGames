import { faCaretDown, faCaretLeft, faCaretRight, faCaretUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const FLECHAS = { arriba: faCaretUp, derecha: faCaretRight, abajo: faCaretDown, izquierda: faCaretLeft };
const CENTRO = 0.2;

const Palanca = ({ ref, empujar }) => {
  const seguir = (evento) => {
    if (!evento.currentTarget.hasPointerCapture(evento.pointerId)) return;
    const { left, top, width, height } = evento.currentTarget.getBoundingClientRect();
    const x = ((evento.clientX - left) / width) * 2 - 1;
    const y = ((evento.clientY - top) / height) * 2 - 1;
    const fuerza = Math.hypot(x, y);
    empujar(...(fuerza < CENTRO ? [0, 0] : [x / fuerza, y / fuerza]));
  };

  const agarrar = (evento) => {
    evento.preventDefault();
    evento.currentTarget.setPointerCapture(evento.pointerId);
    seguir(evento);
  };

  return (
    <div
      className="palanca"
      ref={ref}
      aria-hidden="true"
      onPointerDown={agarrar}
      onPointerMove={seguir}
      onLostPointerCapture={() => empujar(0, 0)}
    >
      {Object.entries(FLECHAS).map(([lado, icono]) => (
        <FontAwesomeIcon className={`palanca_flecha palanca_flecha-${lado}`} icon={icono} key={lado} />
      ))}
      <svg className="palanca_dibujo" viewBox="0 0 120 120">
        <defs>
          <radialGradient id="palanca-bola" cx="0.36" cy="0.28" r="0.78">
            <stop offset="0" stopColor="#ff9d8f" />
            <stop offset="0.28" stopColor="#ea3a36" />
            <stop offset="0.68" stopColor="#b81518" />
            <stop offset="1" stopColor="#5e0709" />
          </radialGradient>
          <linearGradient id="palanca-metal">
            <stop offset="0" stopColor="#4c5058" />
            <stop offset="0.35" stopColor="#f2f5f8" />
            <stop offset="0.6" stopColor="#a5abb5" />
            <stop offset="1" stopColor="#3b3e45" />
          </linearGradient>
          <linearGradient id="palanca-goma">
            <stop offset="0" stopColor="#14130f" />
            <stop offset="0.35" stopColor="#5a564b" />
            <stop offset="1" stopColor="#14130f" />
          </linearGradient>
          <radialGradient id="palanca-hueco" cy="0.3">
            <stop offset="0" stopColor="#0b0a08" />
            <stop offset="1" stopColor="#38352d" />
          </radialGradient>
        </defs>
        <ellipse cx="60" cy="86" rx="40" ry="24" fill="url(#palanca-hueco)" />
        <ellipse className="palanca_sombra" cx="64" cy="92" rx="26" ry="14" />
        <ellipse cx="60" cy="88" rx="25" ry="13" fill="url(#palanca-goma)" />
        <ellipse cx="60" cy="83" rx="19" ry="10" fill="url(#palanca-goma)" />
        <ellipse cx="60" cy="79" rx="13" ry="7" fill="url(#palanca-goma)" />
        <path className="palanca_vara" d="M54 34h12v46a6 3 0 0 1-12 0z" fill="url(#palanca-metal)" />
        <g className="palanca_bola">
          <circle cx="60" cy="30" r="25" fill="url(#palanca-bola)" />
          <ellipse cx="51" cy="18" rx="8" ry="5" fill="white" opacity="0.75" transform="rotate(-28 51 18)" />
          <path d="M42 44a23 23 0 0 0 36 0 26 26 0 0 1-36 0z" fill="#ff8a7a" opacity="0.4" />
        </g>
      </svg>
    </div>
  );
};

export default Palanca;
