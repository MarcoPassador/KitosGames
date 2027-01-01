import { Link } from "react-router";
import { useJuegos } from "../contextos/JuegosContext";
import Dibujo from "./Dibujo";
import { EsqueletoBanner } from "./Esqueletos";
import Portada from "./Portada";

const Banner = () => {
  const { situacion, juegos } = useJuegos();

  return (
    <section className="banner">
      <div className="banner_datos">
        <h1 className="banner_titulo">Elegí tu próxima partida</h1>
        <div className="banner_mago">
          <Dibujo nombre="mago" />
          <p className="banner_globo">¿No sabés qué jugar? Con siete preguntas te encuentro un juego. Con once, también te armo un mapa.</p>
        </div>
        <Link className="boton" to="/jugar">
          Empezar a jugar
        </Link>
      </div>
      <div className="banner_portadas">
        {situacion === "cargando" && <EsqueletoBanner />}
        {juegos.slice(8, 13).map((juego) => (
          <Portada key={juego.id} juego={juego} tamanos="170px" />
        ))}
      </div>
    </section>
  );
};

export default Banner;
