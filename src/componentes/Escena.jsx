import { useEffect, useEffectEvent, useId, useRef, useState } from "react";
import { crearMotor } from "../juego/motor";
import Dibujo from "./Dibujo";

const Escena = ({ clave, pregunta, motorRef, pisada, alPisar, alElegir }) => {
  const { escena, numero, total, titulo, detalle, opciones } = pregunta;
  const [fallo, setFallo] = useState(null);
  const escenario = useRef(null);
  const fondo = useRef(null);
  const actores = useRef(null);
  const id = useId();

  const elegir = useEffectEvent((indice) => alElegir(opciones[indice].id));
  const fallar = useEffectEvent(() => setFallo(clave));

  useEffect(() => {
    const motor = crearMotor({
      escenario: escenario.current,
      fondo: fondo.current,
      actores: actores.current,
      alPisar,
      alElegir: (indice) => elegir(indice),
      alFallar: () => fallar(),
    });
    motorRef.current = motor;
    return () => {
      motor.destruir();
      motorRef.current = null;
    };
  }, [motorRef, alPisar]);

  useEffect(() => motorRef.current.entrar(escena), [motorRef, clave, escena]);

  return (
    <div className="escena" ref={escenario} role="group" aria-labelledby={id} tabIndex={-1}>
      <canvas className="escena_lienzo" ref={fondo} aria-hidden="true" />
      <div className="escena_dialogo">
        <div className="escena_mago" data-mago />
        <div className="escena_globo">
          <h2 id={id}>
            {numero && (
              <span className="escena_numero">
                Pregunta {numero} de {total}
              </span>
            )}
            {titulo}
          </h2>
          {detalle && <p className="escena_detalle">{detalle}</p>}
          {fallo === clave && (
            <p className="escena_ayuda" role="status">
              Pisá una respuesta primero.
            </p>
          )}
        </div>
      </div>
      <div className={`escena_opciones escena_opciones-${opciones.length}`} key={clave}>
        {opciones.map(({ id: opcion, nombre, dibujo }, i) => (
          <button
            className="opcion"
            key={opcion}
            aria-current={i === pisada}
            onMouseDown={(evento) => evento.preventDefault()}
            onClick={() => motorRef.current.caminarA(i)}
          >
            <span className="opcion_cartel">{nombre}</span>
            <span className="opcion_baldosa" data-baldosa>
              {dibujo && <Dibujo nombre={dibujo} />}
            </span>
          </button>
        ))}
      </div>
      <canvas className="escena_lienzo escena_actores" ref={actores} aria-hidden="true" />
      <span className="oculto" role="status">
        {opciones[pisada]?.nombre}
      </span>
    </div>
  );
};

export default Escena;
