import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { traerJuegos } from "../datos/tienda";

const CARGANDO = { situacion: "cargando", juegos: [] };

const JuegosContext = createContext();

export const useJuegos = () => useContext(JuegosContext);

export const JuegosProvider = ({ children }) => {
  const [estado, setEstado] = useState(CARGANDO);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    let vigente = true;
    traerJuegos().then(
      (juegos) => vigente && setEstado({ situacion: "listo", juegos }),
      () => vigente && setEstado({ situacion: "error", juegos: [] })
    );
    return () => {
      vigente = false;
    };
  }, [intento]);

  const valor = useMemo(
    () => ({
      ...estado,
      reintentar: () => {
        setEstado(CARGANDO);
        setIntento((anterior) => anterior + 1);
      },
    }),
    [estado]
  );

  return <JuegosContext value={valor}>{children}</JuegosContext>;
};
