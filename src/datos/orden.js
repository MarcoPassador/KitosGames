const CLAVE = "kitosgames:orden";
const LETRAS = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

let numero = null;

const generar = () => {
  const azar = crypto.getRandomValues(new Uint8Array(8));
  return `KG-${[...azar].map((valor) => LETRAS[valor % LETRAS.length]).join("")}`;
};

const conAlmacen = (usar) => {
  try {
    return usar(sessionStorage);
  } catch {
    return null;
  }
};

// Se conserva hasta que la compra termina: un reintento escribe la misma orden y no la duplica
export const numeroDeOrden = () => {
  numero ??= conAlmacen((almacen) => almacen.getItem(CLAVE)) ?? generar();
  conAlmacen((almacen) => almacen.setItem(CLAVE, numero));
  return numero;
};

export const cerrarOrden = () => {
  numero = null;
  conAlmacen((almacen) => almacen.removeItem(CLAVE));
};
