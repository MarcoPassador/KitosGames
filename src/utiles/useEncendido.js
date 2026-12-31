import { useEffect, useState } from "react";
import { useMedia } from "./useMedia";

const ESPERA = 320;
const PARTE_VISIBLE = 0.2;

// Avanza paso a paso desde que el elemento se ve. Con movimiento reducido empieza terminado
export const useEncendido = (ref, total) => {
  const quieto = useMedia("(prefers-reduced-motion: reduce)");
  const [visto, setVisto] = useState(false);
  const [avance, setAvance] = useState(1);
  const paso = quieto ? total : avance;

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some(({ isIntersecting }) => isIntersecting)) return;
        setVisto(true);
        observador.disconnect();
      },
      { threshold: PARTE_VISIBLE }
    );
    observador.observe(ref.current);
    return () => observador.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!visto || paso >= total) return;
    const reloj = setTimeout(() => setAvance(paso + 1), ESPERA);
    return () => clearTimeout(reloj);
  }, [visto, paso, total]);

  return [paso, () => setAvance(total)];
};
