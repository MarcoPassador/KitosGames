import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import Footer from "./componentes/Footer";
import Header from "./componentes/Header";
import { CarritoProvider } from "./contextos/CarritoContext";
import { JuegosProvider } from "./contextos/JuegosContext";
import Carrito from "./paginas/Carrito";
import Catalogo from "./paginas/Catalogo";
import Compra from "./paginas/Compra";
import Ficha from "./paginas/Ficha";

const App = () => (
  <JuegosProvider>
    <CarritoProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Catalogo />} />
              <Route path="/juegos/:categoria" element={<Catalogo />} />
              <Route path="/detalle/:id" element={<Ficha />} />
              <Route path="/carrito" element={<Carrito />} />
              <Route path="/checkout" element={<Compra />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </CarritoProvider>
  </JuegosProvider>
);

export default App;
