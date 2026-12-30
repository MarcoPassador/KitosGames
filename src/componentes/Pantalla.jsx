import Portada from "./Portada";

const Pantalla = ({ juego, className = "", children }) => (
  <div className={`pantalla ${className}`}>
    {juego && <Portada className="pantalla_fondo" key={juego.id} juego={juego} tamanos="150px" />}
    {children}
  </div>
);

export default Pantalla;
