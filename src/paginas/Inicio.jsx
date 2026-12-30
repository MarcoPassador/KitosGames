import Banner from "../componentes/Banner";
import Catalogo from "../componentes/Catalogo";
import ConJuegos from "../componentes/ConJuegos";
import { useTitulo } from "../utiles/useTitulo";

const Inicio = () => {
  useTitulo();

  return (
    <>
      <Banner />
      <section className="seccion">
        <h2 className="titulo">Todos los juegos</h2>
        <ConJuegos>
          <Catalogo />
        </ConJuegos>
      </section>
    </>
  );
};

export default Inicio;
