import Arcade from "../componentes/Arcade";
import Catalogo from "../componentes/Catalogo";
import { useJuegos } from "../contextos/JuegosContext";
import { useTitulo } from "../utiles/useTitulo";

const Inicio = () => {
  const { situacion } = useJuegos();
  useTitulo();

  return (
    <>
      <Arcade />
      {situacion === "listo" && (
        <section className="seccion">
          <h2 className="titulo">Todos los juegos</h2>
          <Catalogo />
        </section>
      )}
    </>
  );
};

export default Inicio;
