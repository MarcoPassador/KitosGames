import { useState } from "react";
import { validarEmail, validarNombre } from "../utiles/validar";
import Campo from "./Campo";

const CAMPOS = [
  { nombre: "nombre", etiqueta: "Nombre", autoComplete: "given-name", validar: validarNombre("nombre") },
  { nombre: "apellido", etiqueta: "Apellido", autoComplete: "family-name", validar: validarNombre("apellido") },
  { nombre: "email", etiqueta: "Email", type: "email", autoComplete: "email", validar: validarEmail },
];

const FormularioCompra = ({ cargando, enviando, fallo, alEnviar }) => {
  const [datos, setDatos] = useState({ nombre: "", apellido: "", email: "" });
  const [revisados, setRevisados] = useState([]);

  const enviar = (evento) => {
    evento.preventDefault();
    setRevisados(CAMPOS.map(({ nombre }) => nombre));
    const erroneo = CAMPOS.find(({ nombre, validar }) => validar(datos[nombre]));
    if (erroneo) evento.currentTarget.elements[erroneo.nombre].focus();
    else alEnviar(datos);
  };

  return (
    <form className="compra_datos" onSubmit={enviar} noValidate>
      <h2 className="compra_titulo">Tus datos</h2>
      <p className="compra_nota">
        Esta es una tienda de muestra: no se cobra nada, y tus datos no se guardan ni se envían.
      </p>
      {CAMPOS.map(({ nombre, validar, ...campo }) => (
        <Campo
          key={nombre}
          nombre={nombre}
          {...campo}
          value={datos[nombre]}
          error={revisados.includes(nombre) ? validar(datos[nombre]) : ""}
          onChange={({ target }) => setDatos({ ...datos, [nombre]: target.value })}
          onBlur={() => datos[nombre] && setRevisados([...revisados, nombre])}
        />
      ))}
      {fallo && (
        <p className="compra_error" role="alert">
          No pudimos confirmar tu orden. Tu carrito sigue guardado: volvé a intentar, no se va a duplicar.
        </p>
      )}
      <button className="boton" disabled={cargando || enviando}>
        {cargando ? "Cargando tu compra..." : enviando ? "Enviando..." : "Confirmar compra"}
      </button>
    </form>
  );
};

export default FormularioCompra;
