import { useState } from "react";
import { Link, useParams } from "react-router";
import { AvisoVacio } from "../componentes/Aviso";
import BotonCarrito from "../componentes/BotonCarrito";
import Cantidad from "../componentes/Cantidad";
import ConJuegos from "../componentes/ConJuegos";
import { EsqueletoFicha } from "../componentes/Esqueletos";
import Pantalla from "../componentes/Pantalla";
import Plataformas from "../componentes/Plataformas";
import Portada from "../componentes/Portada";
import TarjetaJuego from "../componentes/TarjetaJuego";
import { useCarrito } from "../contextos/CarritoContext";
import { useJuegos } from "../contextos/JuegosContext";
import { precio } from "../utiles/formato";
import { useTitulo } from "../utiles/useTitulo";

const OTROS = 4;

const Detalle = ({ juego }) => {
  const { estaEnCarrito } = useCarrito();
  const [cantidad, setCantidad] = useState(1);

  return (
    <>
      <nav className="migas" aria-label="Ubicación">
        <Link to="/">Inicio</Link> / <Link to="/juegos">Juegos</Link> /{" "}
        <span aria-current="page">{juego.name}</span>
      </nav>
      <Pantalla juego={juego} className="ficha">
        <Portada
          className="ficha_portada"
          juego={juego}
          tamanos="(min-width: 640px) 380px, 300px"
          conTexto
        />
        <div className="ficha_datos">
          <Plataformas ids={juego.platforms} />
          <h1 className="ficha_nombre">{juego.name}</h1>
          <p className="ficha_genero">
            {juego.genre}, {juego.year}
          </p>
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
      <ConJuegos esqueleto={<EsqueletoFicha />}>
        <AvisoVacio Titulo="h1">No encontramos ese juego</AvisoVacio>
      </ConJuegos>
    );
  }

  const otros = juegos
    .filter((otro) => otro.id !== id)
    .sort((a, b) => (b.genre === juego.genre) - (a.genre === juego.genre))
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
