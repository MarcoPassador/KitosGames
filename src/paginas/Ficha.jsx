import { useState } from "react";
import { Link, useParams } from "react-router";
import { AvisoVacio } from "../componentes/Aviso";
import BotonCarrito from "../componentes/BotonCarrito";
import Cantidad from "../componentes/Cantidad";
import ConJuegos from "../componentes/ConJuegos";
import Pantalla from "../componentes/Pantalla";
import Plataforma from "../componentes/Plataforma";
import TarjetaJuego from "../componentes/TarjetaJuego";
import { useCarrito } from "../contextos/CarritoContext";
import { useJuegos } from "../contextos/JuegosContext";
import { buscarPlataforma } from "../datos/plataformas";
import { precio } from "../utiles/formato";
import { useTitulo } from "../utiles/useTitulo";

const OTROS = 4;

const Detalle = ({ juego }) => {
  const { estaEnCarrito } = useCarrito();
  const [cantidad, setCantidad] = useState(1);
  const plataforma = buscarPlataforma(juego.category);

  return (
    <>
      <nav className="migas" aria-label="Ubicación">
        <Link to="/">Inicio</Link> /{" "}
        {plataforma && (
          <>
            <Link to={`/juegos/${plataforma.id}`}>{plataforma.nombre}</Link> /{" "}
          </>
        )}
        <span aria-current="page">{juego.name}</span>
      </nav>
      <Pantalla img={juego.img} className="ficha">
        <img className="ficha_portada" src={juego.img} alt={`Portada de ${juego.name}`} />
        <div className="ficha_datos">
          <Plataforma id={juego.category} />
          <h1 className="ficha_nombre">{juego.name}</h1>
          <p className="ficha_precio">{precio(juego.price)}</p>
          <p className="ficha_texto">{juego.detail}</p>
          <div className="ficha_compra">
            {juego.stock > 0 && !estaEnCarrito(juego.id) && (
              <Cantidad valor={cantidad} maximo={juego.stock} cambiar={setCantidad} />
            )}
            <BotonCarrito juego={juego} cantidad={cantidad} texto="Agregar al carrito" />
          </div>
          {juego.stock > 0 && (
            <p className="ficha_stock">
              {juego.stock === 1 ? "Queda 1 unidad" : `Quedan ${juego.stock} unidades`}
            </p>
          )}
        </div>
      </Pantalla>
    </>
  );
};

const Ficha = () => {
  const { id } = useParams();
  const { situacion, juegos } = useJuegos();
  const juego = juegos.find((otro) => otro.id === id);
  useTitulo(juego?.name ?? (situacion === "listo" ? "Juego no encontrado" : undefined));

  if (!juego) {
    return (
      <ConJuegos>
        <AvisoVacio Titulo="h1">No encontramos ese juego</AvisoVacio>
      </ConJuegos>
    );
  }

  const otros = juegos
    .filter((otro) => otro.id !== id)
    .sort((a, b) => (b.category === juego.category) - (a.category === juego.category))
    .slice(0, OTROS);

  return (
    <>
      <Detalle key={id} juego={juego} />
      {otros.length > 0 && (
        <section className="seccion">
          <h2 className="titulo">Más juegos</h2>
          <ul className="catalogo">
            {otros.map((otro) => (
              <TarjetaJuego key={otro.id} juego={otro} />
            ))}
          </ul>
        </section>
      )}
    </>
  );
};

export default Ficha;
