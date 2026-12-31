import Logo from "./Logo";

const Footer = () => (
  <footer className="footer">
    <div className="footer_barra">
      <Logo />
      <p>
        Tienda de demostración: los precios, en dólares, y el stock son de ejemplo.
        <br />
        Proyecto de <a href="https://github.com/MarcoPassador">Marco Passador</a>.
      </p>
      <button className="footer_subir" onClick={() => window.scrollTo(0, 0)}>
        Volver arriba
      </button>
    </div>
  </footer>
);

export default Footer;
