import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useId } from "react";
import { PREGUNTAS } from "../datos/recomendador";

const Pregunta = ({ numero, marcada, marcar, responder, refFoco }) => {
  const { titulo, opciones } = PREGUNTAS[numero];
  const id = useId();

  return (
    <div className="pregunta" key={numero}>
      <h2 className="pregunta_titulo" id={id}>
        <span className="maquina_dato">
          Pregunta {numero + 1} de {PREGUNTAS.length}
        </span>
        {titulo}
      </h2>
      <div
        className={`pregunta_opciones pregunta_opciones-${opciones.length}`}
        role="group"
        aria-labelledby={id}
      >
        {opciones.map((opcion, i) => (
          <button
            className="pregunta_opcion"
            key={opcion.id}
            ref={i === marcada ? refFoco : undefined}
            aria-current={i === marcada}
            onMouseDown={(evento) => evento.preventDefault()}
            onFocus={() => marcar(i)}
            onClick={(evento) => responder(opcion.id, evento)}
          >
            <FontAwesomeIcon icon={opcion.icono} />
            {opcion.nombre}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Pregunta;
