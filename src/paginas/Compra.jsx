import { useRef, useState } from "react";
import swal from "sweetalert";
import { AvisoVacio } from "../componentes/Aviso";
import ConJuegos from "../componentes/ConJuegos";
import { useCarrito } from "../contextos/CarritoContext";
import { crearOrden } from "../datos/tienda";

const CAMPOS = [
  { nombre: "nombre", tipo: "text", minimo: 2, invalido: "Nombre invalido" },
  { nombre: "apellido", tipo: "text", minimo: 2, invalido: "Apellido invalido" },
  { nombre: "email", tipo: "email", minimo: 5, invalido: "Email invalido" },
];

const armarOrden = (datos, renglones, total) => ({
  comprador: { datos },
  item: renglones.map(({ id, name, img, price, cantidad, subtotal }) => ({
    id,
    name,
    img,
    prices: price,
    count: cantidad,
    subtot: subtotal,
  })),
  total,
});

const Compra = () => {
  const { renglones, total, vaciar } = useCarrito();
  const [datos, setDatos] = useState({ nombre: "", apellido: "", email: "" });
  const [situacion, setSituacion] = useState("lista");
  const enviando = useRef(false);

  const enviar = async (e) => {
    e.preventDefault();
    if (enviando.current) return;

    const erroneo = CAMPOS.find(({ nombre, minimo }) => datos[nombre].trim().length < minimo);
    if (erroneo) {
      alert(erroneo.invalido);
      return;
    }

    enviando.current = true;
    setSituacion("enviando");
    try {
      const id = await crearOrden(armarOrden(datos, renglones, total));
      swal({
        title: `Gracias por comprar con nosotros, ${datos.nombre}, tu id de orden es ${id}`,
        icon: "success",
        button: "Ok",
      });
      vaciar();
      setSituacion("lista");
    } catch {
      setSituacion("error");
    } finally {
      enviando.current = false;
    }
  };

  return (
    <div className="divCheck">
      <h2>Checkout</h2>
      <ConJuegos>
        {renglones.length === 0 ? (
          <AvisoVacio>Tu carrito está vacío</AvisoVacio>
        ) : (
          <div className="divForm">
            <h3 className="tituCheck">Ingrese sus datos</h3>
            <form className="formCheck" onSubmit={enviar}>
              {CAMPOS.map(({ nombre, tipo }) => (
                <div className="inputCheck" key={nombre}>
                  <input
                    type={tipo}
                    name={nombre}
                    placeholder={`Ingresar ${nombre}`}
                    aria-label={`Ingresar ${nombre}`}
                    className="inputsCheck"
                    value={datos[nombre]}
                    onChange={(e) => setDatos({ ...datos, [nombre]: e.target.value })}
                  />
                </div>
              ))}
              {situacion === "error" && (
                <p className="errorCheck" role="alert">
                  No pudimos registrar tu orden. Tu carrito sigue guardado: volvé a intentar.
                </p>
              )}
              <input
                type="submit"
                className="btnCheck"
                value={situacion === "enviando" ? "Enviando..." : "Finalizar"}
                disabled={situacion === "enviando"}
              />
            </form>
            <div className="divResu">
              <h3>Su resumen de compra:</h3>
              {renglones.map(({ id, name, cantidad, subtotal }) => (
                <div className="resuCheck" key={id}>
                  <span>
                    <b>Nombre :</b>
                    {name}
                  </span>
                  <span>
                    <b>Cantidad: </b>
                    {cantidad}
                  </span>
                  <span>
                    <b>Subtotal: </b>$ {subtotal}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </ConJuegos>
    </div>
  );
};

export default Compra;
