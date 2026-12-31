import { useCallback, useSyncExternalStore } from "react";

export const useMedia = (consulta) => {
  const suscribir = useCallback(
    (avisar) => {
      const media = window.matchMedia(consulta);
      media.addEventListener("change", avisar);
      return () => media.removeEventListener("change", avisar);
    },
    [consulta]
  );
  return useSyncExternalStore(suscribir, () => window.matchMedia(consulta).matches);
};
