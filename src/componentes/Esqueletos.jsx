import Dibujo from "./Dibujo";
import "./esqueletos.css";
import Pantalla from "./Pantalla";

// Se dividen justo en 2, 3 y 4 columnas
const TARJETAS = 12;
const DIBUJOS = ["mandoClaro", "castillo", "cohete", "espadas", "gema", "calavera", "brujula", "pocion"];

const repetir = (cantidad, crear) => Array.from({ length: cantidad }, (_, i) => crear(i));

const Hueso = ({ className }) => <span className={`hueso ${className}`} />;

// Ocupa el alto del texto que reemplaza, porque toma su tipografía
const Linea = ({ ancho }) => (
  <span className="hueso hueso-linea" style={{ width: ancho }}>
    &nbsp;
  </span>
);

const HuesoPortada = ({ className = "", i = 0 }) => (
  <span className={`hueso hueso-portada ${className}`} style={{ "--turno": i % 4 }}>
    <Dibujo nombre={DIBUJOS[i % DIBUJOS.length]} />
  </span>
);

const Esqueleto = ({ children }) => <div className="esqueleto">{children}</div>;

const Tarjeta = ({ i }) => (
  <li className="tarjeta">
    <div className="tarjeta_link">
      <HuesoPortada className="tarjeta_portada" i={i} />
      <p className="tarjeta_nombre">
        <Linea ancho={["85%", "60%", "75%", "50%"][i % 4]} />
      </p>
    </div>
    <p className="plataformas">
      <Linea ancho="35%" />
    </p>
    <p className="tarjeta_precio">
      <Linea ancho="50%" />
    </p>
    <Hueso className="boton tarjeta_boton" />
  </li>
);

const Tarjetas = ({ cantidad }) => (
  <ul className="catalogo" aria-hidden="true">
    {repetir(cantidad, (i) => (
      <Tarjeta key={i} i={i} />
    ))}
  </ul>
);

const Total = ({ children }) => (
  <p className="total">
    <span role="status">{children}</span>
    <strong>
      <Linea ancho="120px" />
    </strong>
  </p>
);

export const EsqueletoCatalogo = () => (
  <Esqueleto>
    <Tarjetas cantidad={TARJETAS} />
  </Esqueleto>
);

export const EsqueletoBanner = () => repetir(5, (i) => <HuesoPortada key={i} i={i} />);

export const EsqueletoFicha = () => (
  <Esqueleto>
    <p className="migas" role="status">
      Cargando el juego...
    </p>
    <Pantalla className="ficha">
      <HuesoPortada className="ficha_portada" />
      <div className="ficha_datos">
        <p className="plataformas">
          <Linea ancho="60%" />
        </p>
        <p className="ficha_nombre">
          <Linea ancho="70%" />
        </p>
        <p className="ficha_genero">
          <Linea ancho="40%" />
        </p>
        <p className="ficha_precio">
          <Linea ancho="130px" />
        </p>
        <p className="ficha_texto">
          <Linea ancho="100%" />
          <Linea ancho="94%" />
          <Linea ancho="97%" />
          <Linea ancho="55%" />
        </p>
        <div className="ficha_compra">
          <Hueso className="boton hueso-boton" />
        </div>
        <p className="ficha_stock">
          <Linea ancho="140px" />
        </p>
      </div>
    </Pantalla>
    <section className="seccion">
      <p className="titulo">
        <Linea ancho="180px" />
      </p>
      <Tarjetas cantidad={4} />
    </section>
  </Esqueleto>
);

export const EsqueletoRenglones = ({ cantidad }) => (
  <Esqueleto>
    <ul className="renglones" aria-hidden="true">
      {repetir(cantidad, (i) => (
        <li key={i} className="renglon">
          <HuesoPortada className="renglon_portada" i={i} />
          <div className="renglon_datos">
            <p className="renglon_nombre">
              <Linea ancho="70%" />
            </p>
            <p>
              <Linea ancho="45%" />
            </p>
          </div>
          <Hueso className="cantidad" />
          <p className="renglon_subtotal">
            <Linea ancho="80px" />
          </p>
        </li>
      ))}
    </ul>
    <Total>Cargando tu carrito...</Total>
    <div className="acciones">
      <Hueso className="boton hueso-boton" />
      <Hueso className="boton hueso-boton" />
    </div>
  </Esqueleto>
);

export const EsqueletoResumen = ({ cantidad }) => (
  <Esqueleto>
    <ul className="resumen" aria-hidden="true">
      {repetir(cantidad, (i) => (
        <li key={i}>
          <Linea ancho="55%" />
          <Linea ancho="70px" />
        </li>
      ))}
    </ul>
    <Total>Cargando...</Total>
  </Esqueleto>
);

export const EsqueletoRecomendacion = () => (
  <Esqueleto>
    <div className="recomendacion">
      <HuesoPortada className="recomendacion_portada" />
      <div className="recomendacion_datos">
        <p className="maquina_dato" role="status">
          Buscando tu juego...
        </p>
        <p className="recomendacion_nombre">
          <Linea ancho="65%" />
        </p>
        <p className="recomendacion_motivo">
          <Linea ancho="100%" />
          <Linea ancho="94%" />
          <Linea ancho="60%" />
        </p>
        <p className="recomendacion_precio">
          <Linea ancho="120px" />
        </p>
        <div className="recomendacion_compra">
          <Hueso className="boton hueso-boton" />
          <Hueso className="boton hueso-boton" />
        </div>
      </div>
      <div className="recomendacion_sugeridos">
        {repetir(3, (i) => (
          <HuesoPortada key={i} className="recomendacion_sugerido" i={i} />
        ))}
      </div>
    </div>
  </Esqueleto>
);

export const EsqueletoMapa = () => (
  <Esqueleto>
    <p className="maquina_dato" role="status">
      Cargando el mapa...
    </p>
    <p className="titulo">
      <Linea ancho="280px" />
    </p>
    <span className="hueso hueso-mapa">
      <Dibujo nombre="mapa" />
    </span>
  </Esqueleto>
);
