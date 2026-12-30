import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { useTitulo } from "../utiles/useTitulo";
import Resumen from "./Resumen";

const OrdenConfirmada = ({ orden: { numero, nombre, renglones, total } }) => {
  const titulo = useRef(null);
  useTitulo("Compra confirmada");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    titulo.current.focus({ preventScroll: true });
  }, []);

  return (
    <section className="ticket">
      <h1 className="ticket_titulo" ref={titulo} tabIndex={-1}>
        ¡Gracias, {nombre}!
      </h1>
      <p>Tu compra quedó confirmada con el número</p>
      <p className="ticket_numero">{numero}</p>
      <Resumen renglones={renglones} total={total} />
      <p className="ticket_nota">Es una compra de muestra: no se cobró nada.</p>
      <Link className="boton" to="/juegos">
        Seguir mirando juegos
      </Link>
    </section>
  );
};

export default OrdenConfirmada;
