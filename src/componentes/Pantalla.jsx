const Pantalla = ({ img, className = "", children }) => (
  <div className={`pantalla ${className}`}>
    {img && <img className="pantalla_fondo" key={img} src={img} alt="" />}
    {children}
  </div>
);

export default Pantalla;
