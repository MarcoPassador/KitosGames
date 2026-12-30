import { useRef, useState } from "react";
import swal from "sweetalert";
import { AvisoVacio } from "../componentes/Aviso";
import ConJuegos from "../componentes/ConJuegos";
import { useCarrito } from "../contextos/CarritoContext";
import { crearOrden } from "../datos/tienda";
import { precio } from "../utiles/formato";
import { useTitulo } from "../utiles/useTitulo";

const CAMPOS = [
  { nombre: "nombre", etiqueta: "Nombre", tipo: "text", completar: "given-name", minimo: 2 },
  { nombre: "apellido", etiqueta: "Apellido", tipo: "text", completar: "family-name", minimo: 2 },
  { nombre: "email", etiqueta: "Email", tipo: "email", completar: "email", minimo: 5 },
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
  useTitulo("Finalizar compra");

  const enviar = async (e) => {
    e.preventDefault();
    if (enviando.current) return;

    const erroneo = CAMPOS.find(({ nombre, minimo }) => datos[nombre].trim().length < minimo);
    if (erroneo) {
      alert(`Revisá este dato: ${erroneo.etiqueta}`);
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
    <div className="angosto">
      <h1 className="titulo">Finalizar compra</h1>
      <ConJuegos>
        {renglones.length === 0 ? (
          <AvisoVacio>Tu carrito está vacío</AvisoVacio>
        ) : (
          <div className="compra">
            <form className="compra_datos" onSubmit={enviar}>
              <h2 className="compra_titulo">Tus datos</h2>
              {CAMPOS.map(({ nombre, etiqueta, tipo, completar }) => (
                <div className="campo" key={nombre}>
                  <label htmlFor={nombre}>{etiqueta}</label>
                  <input
                    id={nombre}
                    type={tipo}
                    name={nombre}
                    autoComplete={completar}
                    value={datos[nombre]}
                    onChange={(e) => setDatos({ ...datos, [nombre]: e.target.value })}
                  />
                </div>
              ))}
              {situacion === "error" && (
                <p className="compra_error" role="alert">
                  No pudimos registrar tu orden. Tu carrito sigue guardado: volvé a intentar.
                </p>
              )}
              <button className="boton" disabled={situacion === "enviando"}>
                {situacion === "enviando" ? "Enviando..." : "Finalizar"}
              </button>
            </form>
            <section className="compra_resumen">
              <h2 className="compra_titulo">Tu compra</h2>
              <ul>
                {renglones.map(({ id, name, cantidad, subtotal }) => (
                  <li key={id}>
                    <span>
                      {cantidad} x {name}
                    </span>
                    <span>{precio(subtotal)}</span>
                  </li>
                ))}
              </ul>
              <p className="total">
                Total <strong>{precio(total)}</strong>
              </p>
            </section>
          </div>
        )}
      </ConJuegos>
    </div>
  );
};

export default Compra;
