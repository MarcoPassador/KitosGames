const CARPETA = `${import.meta.env.BASE_URL}img/juegos/`;

const Portada = ({ juego, tamanos, conTexto = false, ...resto }) => (
  <img
    src={`${CARPETA}${juego.id}.webp`}
    srcSet={`${CARPETA}${juego.id}-300.webp 300w, ${CARPETA}${juego.id}.webp 600w`}
    sizes={tamanos}
    width="600"
    height="900"
    alt={conTexto ? `Portada de ${juego.name}` : ""}
    {...resto}
  />
);

export default Portada;
