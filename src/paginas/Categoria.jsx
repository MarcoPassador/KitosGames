import { useParams } from "react-router";
import { AvisoVacio } from "../componentes/Aviso";
import Catalogo from "../componentes/Catalogo";
import ConJuegos from "../componentes/ConJuegos";
import { buscarPlataforma } from "../datos/plataformas";
import { useTitulo } from "../utiles/useTitulo";

const Categoria = () => {
  const { categoria } = useParams();
  const plataforma = buscarPlataforma(categoria);
  const existe = !categoria || plataforma;
  const titulo = plataforma ? `Juegos de ${plataforma.nombre}` : "Todos los juegos";
  useTitulo(existe ? titulo : "Plataforma no encontrada");

  if (!existe) return <AvisoVacio Titulo="h1">No tenemos esa plataforma</AvisoVacio>;

  return (
    <>
      <h1 className="titulo">{titulo}</h1>
      <ConJuegos>
        <Catalogo categoria={categoria} tituloTarjeta="h2" />
      </ConJuegos>
    </>
  );
};

export default Categoria;
