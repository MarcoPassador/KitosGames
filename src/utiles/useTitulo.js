import { useEffect } from "react";

export const useTitulo = (titulo) => {
  useEffect(() => {
    document.title = titulo ? `${titulo} | Kitos Games` : "Kitos Games";
  }, [titulo]);
};
