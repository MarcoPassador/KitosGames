import { useRef, useState } from "react";
import { AvisoVacio } from "../componentes/Aviso";
import ConJuegos from "../componentes/ConJuegos";
import { EsqueletoResumen } from "../componentes/Esqueletos";
import FormularioCompra from "../componentes/FormularioCompra";
import OrdenConfirmada from "../componentes/OrdenConfirmada";
import Resumen from "../componentes/Resumen";
import { useCarrito } from "../contextos/CarritoContext";
import { useJuegos } from "../contextos/JuegosContext";
import { armarOrden } from "../datos/carrito";
import { cerrarOrden, numeroDeOrden } from "../datos/orden";
import { crearOrden } from "../datos/tienda";
import { useTitulo } from "../utiles/useTitulo";

const Compra = () => {
  const { items, renglones, total, vaciar } = useCarrito();
  const cargando = useJuegos().situacion === "cargando";
  const [situacion, setSituacion] = useState("lista");
  const [confirmada, setConfirmada] = useState(null);
  const enviando = useRef(false);
  useTitulo("Finalizar compra");

  const comprar = async ({ nombre }) => {
    if (enviando.current) return;
    enviando.current = true;
    setSituacion("enviando");
    try {
      const numero = numeroDeOrden();
      await crearOrden(numero, armarOrden(renglones));
      cerrarOrden();
      setConfirmada({ numero, nombre: nombre.trim(), renglones, total });
      vaciar();
    } catch {
      setSituacion("error");
    } finally {
      enviando.current = false;
    }
  };

  if (confirmada) return <OrdenConfirmada orden={confirmada} />;

  return (
    <div className="angosto">
      <h1 className="titulo">Finalizar compra</h1>
      <ConJuegos>
        {(cargando ? items : renglones).length === 0 ? (
          <AvisoVacio>Tu carrito está vacío</AvisoVacio>
        ) : (
          <div className="compra">
            <FormularioCompra
              cargando={cargando}
              enviando={situacion === "enviando"}
              fallo={situacion === "error"}
              alEnviar={comprar}
            />
            <section className="compra_resumen">
              <h2 className="compra_titulo">Tu compra</h2>
              {cargando ? (
                <EsqueletoResumen cantidad={items.length} />
              ) : (
                <Resumen renglones={renglones} total={total} />
              )}
            </section>
          </div>
        )}
      </ConJuegos>
    </div>
  );
};

export default Compra;
