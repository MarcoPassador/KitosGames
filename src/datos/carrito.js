const esValido = (item, indice, lista) =>
  typeof item?.id === "string" &&
  Number.isInteger(item.cantidad) &&
  item.cantidad > 0 &&
  lista.findIndex((otro) => otro?.id === item.id) === indice;

export const leerItems = (texto) => {
  try {
    const items = JSON.parse(texto);
    return Array.isArray(items) ? items.filter(esValido) : [];
  } catch {
    return [];
  }
};

const aCentavos = (valor) => Math.round(valor * 100) / 100;

export const armarRenglones = (items, juegos) =>
  items.flatMap(({ id, cantidad: pedida }) => {
    const juego = juegos.find((otro) => otro.id === id);
    if (!juego?.stock) return [];
    const cantidad = Math.min(pedida, juego.stock);
    return [{ ...juego, cantidad, ajustado: cantidad < pedida, subtotal: aCentavos(juego.price * cantidad) }];
  });

export const sumar = (renglones) =>
  aCentavos(renglones.reduce((suma, { subtotal }) => suma + subtotal, 0));

// Devuelve lo quitado a su lugar sin pisar lo que cambió después
export const restaurarItems = (anteriores, actuales) => [
  ...anteriores.map((item) => actuales.find(({ id }) => id === item.id) ?? item),
  ...actuales.filter(({ id }) => !anteriores.some((item) => item.id === id)),
];

export const armarOrden = (renglones) => ({
  items: renglones.map(({ id, name, price, cantidad, subtotal }) => ({
    id,
    name,
    price,
    quantity: cantidad,
    subtotal,
  })),
  total: sumar(renglones),
});
