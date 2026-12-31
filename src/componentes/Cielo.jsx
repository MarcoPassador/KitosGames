import { useMemo } from "react";
import { buscarVecina, FORMAS, ubicar, ubicarZonas } from "../datos/mapa";
import { useMedia } from "../utiles/useMedia";

const FLECHAS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };

const linea = (a, b) => `M${a.x} ${a.y}L${b.x} ${b.y}`;

const Cielo = ({ ref, juegos, podio, elegido, elegir, iluminar, estaHueca, avance }) => {
  const encendido = avance === 1;
  const forma = FORMAS[useMedia("(min-width: 768px)") ? "ancha" : "alta"];
  const generos = useMemo(() => ubicar(juegos, forma), [juegos, forma]);
  const estrellas = generos.flatMap((genero) => genero.estrellas);
  const buscarEstrella = ({ id }) => estrellas.find(({ juego }) => juego.id === id);
  const [primera, ...otras] = podio.map(buscarEstrella);

  const situar = ({ x, y }) => ({ left: `${(x / forma.ancho) * 100}%`, top: `${(y / forma.alto) * 100}%` });

  const moverFoco = (evento) => {
    const actual = estrellas.find(({ juego }) => juego.id === evento.target.dataset.id);
    if (!FLECHAS[evento.key] || !actual) return;
    evento.preventDefault();
    const { juego } = buscarVecina(estrellas, actual, FLECHAS[evento.key]);
    evento.currentTarget.querySelector(`[data-id="${juego.id}"]`).focus();
  };

  const describir = (juego) => {
    const puesto = podio.indexOf(juego) + 1;
    return [
      juego.name,
      puesto > 0 && `número ${puesto} de tu constelación`,
      estaHueca(juego) && "no lo podés jugar así",
    ]
      .filter(Boolean)
      .join(", ");
  };

  return (
    <div
      className={encendido ? "cielo" : "cielo cielo-apagado"}
      ref={ref}
      role="group"
      aria-label="Estrellas. Con las flechas pasás de una a otra"
      style={{ aspectRatio: `${forma.ancho} / ${forma.alto}`, "--avance": avance }}
      onKeyDown={moverFoco}
    >
      <svg className="cielo_fondo" viewBox={`0 0 ${forma.ancho} ${forma.alto}`} aria-hidden="true">
        {ubicarZonas(forma).map(({ id, color, x, y, ancho, alto }) => (
          <g key={id} className="cielo_zona">
            <radialGradient id={`zona-${id}`}>
              <stop offset="0" stopColor={color} stopOpacity="0.32" />
              <stop offset="0.5" stopColor={color} stopOpacity="0.16" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </radialGradient>
            <ellipse cx={x} cy={y} rx={ancho * 0.75} ry={alto * 0.85} fill={`url(#zona-${id})`} />
          </g>
        ))}
        {generos.map(({ nombre, color, trazos }) => (
          <path key={nombre} className="cielo_trazos" stroke={color} d={trazos.map(([a, b]) => linea(a, b)).join("")} />
        ))}
        {otras.map((otra) => (
          <path key={otra.juego.id} className="cielo_constelacion" pathLength="1" d={linea(primera, otra)} />
        ))}
      </svg>
      <ul>
        {generos.map((genero) => (
          <li key={genero.nombre} style={{ "--color": genero.color }}>
            <h3 className="cielo_genero" style={situar(genero)}>
              {genero.nombre}
            </h3>
            <ul>
              {genero.estrellas.map(({ juego, x, y }) => (
                <li key={juego.id}>
                  <button
                    className="estrella"
                    data-id={juego.id}
                    data-puesto={(encendido && podio.indexOf(juego) + 1) || undefined}
                    data-hueca={estaHueca(juego) || undefined}
                    data-lado={x < forma.ancho / 3 ? "izquierda" : x > (forma.ancho * 2) / 3 ? "derecha" : undefined}
                    data-borde={y < 50 || undefined}
                    style={{ ...situar({ x, y }), "--luz": iluminar(juego) }}
                    tabIndex={juego === elegido ? 0 : -1}
                    aria-label={describir(juego)}
                    aria-current={juego === elegido}
                    onClick={() => elegir(juego)}
                  >
                    <span className="estrella_nombre">{juego.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Cielo;
