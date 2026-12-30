import { useSearchParams } from "react-router";
import { leerRespuestas } from "../datos/recomendador";

// Las respuestas viven en la dirección: "atrás" vuelve una pregunta y el resultado se puede compartir
export const useRespuestas = () => {
  const [parametros, setParametros] = useSearchParams();
  const respuestas = leerRespuestas(parametros.get("respuestas") ?? "");

  return [respuestas, (nuevas) => setParametros(nuevas.length ? { respuestas: nuevas.join("-") } : {})];
};
