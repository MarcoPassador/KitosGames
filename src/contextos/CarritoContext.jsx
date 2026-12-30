import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { armarRenglones, leerItems, restaurarItems, sumar } from "../datos/carrito";
import { useJuegos } from "./JuegosContext";

const CLAVE = "kitosgames:carrito";

const leer = () => {
  try {
    return leerItems(localStorage.getItem(CLAVE));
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
    const renglones = armarRenglones(items, juegos);

    return {
      items,
      renglones,
      total: sumar(renglones),
      unidades: renglones.reduce((suma, { cantidad }) => suma + cantidad, 0),
      estaEnCarrito: (id) => renglones.some((renglon) => renglon.id === id),
      agregar: (id, cantidad) =>
        setItems((previos) => [...previos.filter((item) => item.id !== id), { id, cantidad }]),
      cambiarCantidad: (id, cantidad) =>
        setItems((previos) => previos.map((item) => (item.id === id ? { id, cantidad } : item))),
      quitar: (id) => setItems((previos) => previos.filter((item) => item.id !== id)),
      vaciar: () => setItems([]),
      restaurar: (anteriores) => setItems((actuales) => restaurarItems(anteriores, actuales)),
    };
  }, [items, juegos]);

  return <CarritoContext value={valor}>{children}</CarritoContext>;
};
