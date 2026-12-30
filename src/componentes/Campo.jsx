const Campo = ({ nombre, etiqueta, error, ...resto }) => (
  <div className="campo">
    <label htmlFor={nombre}>{etiqueta}</label>
    <input
      id={nombre}
      name={nombre}
      aria-invalid={Boolean(error)}
      aria-describedby={`${nombre}-error`}
      {...resto}
    />
    <p className="campo_error" id={`${nombre}-error`} role="status">
      {error}
    </p>
  </div>
);

export default Campo;
