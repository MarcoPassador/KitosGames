import { useParams } from "react-router";
import { AvisoVacio } from "../componentes/Aviso";
import ConJuegos from "../componentes/ConJuegos";
import TarjetaJuego from "../componentes/TarjetaJuego";
import { useJuegos } from "../contextos/JuegosContext";
import banner from "../img/banner.jpg";

const Catalogo = () => {
  const { categoria } = useParams();
  const { juegos } = useJuegos();
  const visibles = categoria ? juegos.filter(({ category }) => category === categoria) : juegos;

  return (
    <div className="listContainer">
      <img className="bannerimg" src={banner} alt="Novedades: Horizon Forbidden West y Elden Ring" />
      <ConJuegos>
        {visibles.length === 0 && <AvisoVacio>No hay juegos en esta categoría</AvisoVacio>}
        {visibles.map((juego) => (
          <TarjetaJuego key={juego.id} juego={juego} />
        ))}
      </ConJuegos>
    </div>
  );
};

export default Catalogo;
