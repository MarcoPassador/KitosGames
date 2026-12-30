import { precio } from "../utiles/formato";

const Resumen = ({ renglones, total }) => (
  <>
    <ul className="resumen">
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
  </>
);

export default Resumen;
