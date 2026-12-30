import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useJuegos } from "./JuegosContext";

const CLAVE = "kitosgames:carrito";

const esValido = (item, indice, lista) =>
  typeof item?.id === "string" &&
  Number.isInteger(item.cantidad) &&
  item.cantidad > 0 &&
  lista.findIndex((otro) => otro?.id === item.id) === indice;

const leer = () => {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardado) ? guardado.filter(esValido) : [];
  } catch {
    return [];
  }
};

const guardar = (items) => {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(items));
  } catch {
    // Sin almacenamiento, el carrito dura lo que dura la visita
  }
};

const CarritoContext = createContext();

export const useCarrito = () => useContext(CarritoContext);

export const CarritoProvider = ({ children }) => {
  const { juegos } = useJuegos();
  const [items, setItems] = useState(leer);

  useEffect(() => guardar(items), [items]);

  useEffect(() => {
    const sincronizar = ({ key }) => {
      if (key === CLAVE || key === null) setItems(leer());
    };
    window.addEventListener("storage", sincronizar);
    return () => window.removeEventListener("storage", sincronizar);
  }, []);

  const valor = useMemo(() => {
    const renglones = items.flatMap(({ id, cantidad }) => {
      const juego = juegos.find((otro) => otro.id === id);
      if (!juego?.stock) return [];
      const disponible = Math.min(cantidad, juego.stock);
      return [{ ...juego, cantidad: disponible, subtotal: juego.price * disponible }];
    });

    return {
      renglones,
      total: renglones.reduce((suma, { subtotal }) => suma + subtotal, 0),
      estaEnCarrito: (id) => renglones.some((renglon) => renglon.id === id),
      agregar: (id, cantidad) =>
        setItems((previos) => [...previos.filter((item) => item.id !== id), { id, cantidad }]),
      quitar: (id) => setItems((previos) => previos.filter((item) => item.id !== id)),
      vaciar: () => setItems([]),
    };
  }, [items, juegos]);

  return <CarritoContext value={valor}>{children}</CarritoContext>;
};
