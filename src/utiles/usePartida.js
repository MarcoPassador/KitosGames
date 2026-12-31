import { useSearchParams } from "react-router";
import { leerPartida } from "../datos/preguntas";

// La partida vive en la dirección: "atrás" vuelve una pregunta y el resultado se puede compartir
export const usePartida = () => {
  const [parametros, setParametros] = useSearchParams();
  const partida = leerPartida(parametros.get("modo"), parametros.get("respuestas") ?? "");

  const setPartida = ({ modo, respuestas }) =>
    setParametros({
      ...(modo && { modo }),
      ...(respuestas.length && { respuestas: respuestas.join("-") }),
    });

  return [partida, setPartida];
};
