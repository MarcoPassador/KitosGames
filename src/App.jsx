import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigationType } from "react-router";
import Footer from "./componentes/Footer";
import Header from "./componentes/Header";
import { CarritoProvider } from "./contextos/CarritoContext";
import { JuegosProvider } from "./contextos/JuegosContext";
import Carrito from "./paginas/Carrito";
import Categoria from "./paginas/Categoria";
import Compra from "./paginas/Compra";
import Ficha from "./paginas/Ficha";
import Inicio from "./paginas/Inicio";
import Jugar from "./paginas/Jugar";
import { enV1 } from "./version/rutas";
import Version from "./version/Version";

const VolverArriba = () => {
  const { pathname } = useLocation();
  const tipo = useNavigationType();

  useEffect(() => {
    if (tipo !== "POP") window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, tipo]);

  return null;
};

const VersionV2 = () => {
  const { pathname } = useLocation();
  return (
    <Version
      actual="2.0"
      otra={`${import.meta.env.BASE_URL}v1/${enV1(pathname)}`}
      quieta={pathname === "/jugar"}
    />
  );
};

// Sin transiciones: el buscador escribe en la dirección y no puede perder letras
const App = () => (
  <JuegosProvider>
    <CarritoProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL} useTransitions={false}>
        <VolverArriba />
        <a className="saltar" href="#contenido">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="contenido" tabIndex={-1}>
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/jugar" element={<Jugar />} />
            <Route path="/juegos" element={<Categoria />} />
            <Route path="/juegos/:categoria" element={<Categoria />} />
            <Route path="/detalle/:id" element={<Ficha />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/checkout" element={<Compra />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
        <VersionV2 />
      </BrowserRouter>
    </CarritoProvider>
  </JuegosProvider>
);

export default App;
