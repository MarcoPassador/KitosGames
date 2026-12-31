const DOLARES = new Intl.NumberFormat("es-AR", {
  style: "currency",
  currency: "USD",
  trailingZeroDisplay: "stripIfInteger",
});

export const precio = (valor) => DOLARES.format(valor);

export const simplificar = (texto) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
