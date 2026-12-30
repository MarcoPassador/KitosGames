export const precio = (valor) => `$${Number(valor).toLocaleString("es-AR")}`;

export const simplificar = (texto) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
