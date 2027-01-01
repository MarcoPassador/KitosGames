import { useId } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { useJuegos } from "../contextos/JuegosContext";
import { buscarCategoria, MARCAS } from "../datos/plataformas";
import { simplificar } from "../utiles/formato";
import { Aviso } from "./Aviso";
import { EsqueletoCatalogo } from "./Esqueletos";
import TarjetaJuego from "./TarjetaJuego";

const PRECIOS = [
  { valor: "0-20", nombre: "Hasta US$ 20", desde: 0, hasta: 20 },
  { valor: "20-40", nombre: "US$ 20 a US$ 40", desde: 20, hasta: 40 },
  { valor: "40-60", nombre: "US$ 40 a US$ 60", desde: 40, hasta: 60 },
  { valor: "60-", nombre: "Más de US$ 60", desde: 60, hasta: Infinity },
];

const ORDENES = {
  menor: { nombre: "Menor precio", comparar: (a, b) => a.price - b.price },
  mayor: { nombre: "Mayor precio", comparar: (a, b) => b.price - a.price },
  nombre: { nombre: "Nombre", comparar: (a, b) => a.name.localeCompare(b.name, "es") },
};

const filtrar = (juegos, { categoria, buscar, genero, rango, orden }) => {
  const texto = simplificar(buscar);
  const consolas = buscarCategoria(categoria)?.consolas;

  const visibles = juegos.filter(
    ({ name, platforms, genre, price }) =>
      (!consolas || consolas.some((id) => platforms.includes(id))) &&
      simplificar(name).includes(texto) &&
      (!genero || genre === genero) &&
      (!rango || (price > rango.desde && price <= rango.hasta))
  );

  return orden ? visibles.sort(orden.comparar) : visibles;
};

const Selector = ({ nombre, valor, vacio, cambiar, disabled, children }) => {
  const id = useId();
  return (
    <div className="campo">
      <label htmlFor={id}>{nombre}</label>
      <select id={id} value={valor} disabled={disabled} onChange={(e) => cambiar(e.target.value)}>
        <option value="">{vacio}</option>
        {children}
      </select>
    </div>
  );
};

const Opcion = ({ id, nombre }) => <option value={id}>{nombre}</option>;

const Catalogo = ({ categoria = "", tituloTarjeta }) => {
  const { situacion, juegos } = useJuegos();
  const cargando = situacion === "cargando";
  const { search } = useLocation();
  const navegar = useNavigate();
  const [parametros, setParametros] = useSearchParams();
  const idBuscar = useId();

  const generos = [...new Set(juegos.map(({ genre }) => genre))].sort((a, b) => a.localeCompare(b, "es"));
  const buscar = parametros.get("buscar") ?? "";
  const genero = generos.find((nombre) => nombre === parametros.get("genero")) ?? "";
  const rango = PRECIOS.find(({ valor }) => valor === parametros.get("precio"));
  const claveOrden = Object.hasOwn(ORDENES, parametros.get("orden") ?? "") ? parametros.get("orden") : "";
  const visibles = filtrar(juegos, { categoria, buscar, genero, rango, orden: ORDENES[claveOrden] });

  const cambiar = (clave, valor) => {
    const nuevos = new URLSearchParams(parametros);
    if (valor) nuevos.set(clave, valor);
    else nuevos.delete(clave);
    setParametros(nuevos, { replace: true });
  };

  return (
    <>
      <div className="filtros">
        <div className="campo filtros_buscar">
          <label htmlFor={idBuscar}>Buscar</label>
          <input
            id={idBuscar}
            type="search"
            placeholder="Nombre del juego"
            autoComplete="off"
            value={buscar}
            onChange={(e) => cambiar("buscar", e.target.value)}
          />
        </div>
        <Selector
          nombre="Plataforma"
          vacio="Todas"
          valor={categoria}
          cambiar={(id) => navegar({ pathname: id ? `/juegos/${id}` : "/juegos", search })}
        >
          {MARCAS.map(({ id, nombre, consolas }) =>
            consolas.length === 1 ? (
              <Opcion key={id} id={id} nombre={nombre} />
            ) : (
              <optgroup key={id} label={nombre}>
                <Opcion id={id} nombre={`Todo ${nombre}`} />
                {consolas.map((consola) => (
                  <Opcion key={consola.id} {...consola} />
                ))}
              </optgroup>
            )
          )}
        </Selector>
        <Selector
          nombre="Género"
          vacio="Todos"
          valor={genero}
          disabled={cargando}
          cambiar={(valor) => cambiar("genero", valor)}
        >
          {generos.map((nombre) => (
            <Opcion key={nombre} id={nombre} nombre={nombre} />
          ))}
        </Selector>
        <Selector
          nombre="Precio"
          vacio="Todos"
          valor={rango?.valor ?? ""}
          cambiar={(valor) => cambiar("precio", valor)}
        >
          {PRECIOS.map(({ valor, nombre }) => (
            <Opcion key={valor} id={valor} nombre={nombre} />
          ))}
        </Selector>
        <Selector
          nombre="Ordenar"
          vacio="Destacados"
          valor={claveOrden}
          cambiar={(valor) => cambiar("orden", valor)}
        >
          {Object.entries(ORDENES).map(([valor, { nombre }]) => (
            <Opcion key={valor} id={valor} nombre={nombre} />
          ))}
        </Selector>
      </div>
      <p className="catalogo_total" role="status">
        {cargando ? "Cargando juegos..." : visibles.length === 1 ? "1 juego" : `${visibles.length} juegos`}
      </p>
      {cargando ? (
        <EsqueletoCatalogo />
      ) : visibles.length > 0 ? (
        <ul className="catalogo">
          {visibles.map((juego) => (
            <TarjetaJuego key={juego.id} juego={juego} Titulo={tituloTarjeta} />
          ))}
        </ul>
      ) : (
        <Aviso>
          <p className="aviso_titulo">Ningún juego coincide con tu búsqueda</p>
          <button className="boton" onClick={() => setParametros({}, { replace: true })}>
            Limpiar filtros
          </button>
        </Aviso>
      )}
    </>
  );
};

export default Catalogo;
