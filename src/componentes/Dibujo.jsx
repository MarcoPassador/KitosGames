import { useLayoutEffect, useRef } from "react";
import { dibujo } from "../juego/pintor";

const Dibujo = ({ nombre }) => {
  const lienzo = useRef(null);

  useLayoutEffect(() => {
    const imagen = dibujo(nombre);
    const { current } = lienzo;
    current.width = imagen.width;
    current.height = imagen.height;
    current.style.width = `calc(var(--pixel) * ${imagen.width})`;
    current.getContext("2d").drawImage(imagen, 0, 0);
  }, [nombre]);

  return <canvas className="dibujo" ref={lienzo} aria-hidden="true" />;
};

export default Dibujo;
