import { useId } from "react";
import { Link, NavLink, useLocation, useSearchParams } from "react-router";
import { useJuegos } from "../contextos/JuegosContext";
import { PLATAFORMAS } from "../datos/plataformas";
import { simplificar } from "../utiles/formato";
import { Aviso } from "./Aviso";
import TarjetaJuego from "./TarjetaJuego";

const PRECIOS = [
  { valor: "0-4000", nombre: "Hasta $4.000", minimo: 0, maximo: 4000 },
  { valor: "4001-6000", nombre: "$4.001 a $6.000", minimo: 4001, maximo: 6000 },
  { valor: "6001-", nombre: "Más de $6.000", minimo: 6001, maximo: Infinity },
];

const ORDENES = {
  menor: { nombre: "Menor precio", comparar: (a, b) => a.price - b.price },
  mayor: { nombre: "Mayor precio", comparar: (a, b) => b.price - a.price },
  nombre: { nombre: "Nombre", comparar: (a, b) => a.name.localeCompare(b.name, "es") },
};

const filtrar = (juegos, { categoria, buscar, rango, orden }) => {
  const texto = simplificar(buscar);

  const visibles = juegos.filter(
    ({ name, platforms, price }) =>
      (!categoria || platforms.includes(categoria)) &&
      simplificar(name).includes(texto) &&
      (!rango || (price >= rango.minimo && price <= rango.maximo))
  );

  return orden ? visibles.sort(orden.comparar) : visibles;
};

const Selector = ({ nombre, valor, vacio, opciones, cambiar }) => {
  const id = useId();
  return (
    <div className="campo">
      <label htmlFor={id}>{nombre}</label>
      <select id={id} value={valor} onChange={(e) => cambiar(e.target.value)}>
        <option value="">{vacio}</option>
        {opciones.map((opcion) => (
          <option key={opcion.valor} value={opcion.valor}>
            {opcion.nombre}
          </option>
        ))}
      </select>
    </div>
  );
};

const Catalogo = ({ categoria, tituloTarjeta }) => {
  const { juegos } = useJuegos();
  const { search } = useLocation();
  const [parametros, setParametros] = useSearchParams();
  const idBuscar = useId();

  const buscar = parametros.get("buscar") ?? "";
  const rango = PRECIOS.find(({ valor }) => valor === parametros.get("precio"));
  const claveOrden = Object.hasOwn(ORDENES, parametros.get("orden") ?? "") ? parametros.get("orden") : "";
  const visibles = filtrar(juegos, { categoria, buscar, rango, orden: ORDENES[claveOrden] });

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
        <div className="campo filtros_plataformas">
          <span id="filtro-plataforma">Plataforma</span>
          <nav className="opciones" aria-labelledby="filtro-plataforma">
            <Link
              className="opcion"
              to={{ pathname: "/juegos", search }}
              aria-current={categoria ? undefined : "page"}
            >
              Todas
            </Link>
            {PLATAFORMAS.map(({ id, nombre }) => (
              <NavLink className="opcion" key={id} to={{ pathname: `/juegos/${id}`, search }}>
                {nombre}
              </NavLink>
            ))}
          </nav>
        </div>
        <Selector
          nombre="Precio"
          vacio="Todos"
          valor={rango?.valor ?? ""}
          opciones={PRECIOS}
          cambiar={(valor) => cambiar("precio", valor)}
        />
        <Selector
          nombre="Ordenar"
          vacio="Destacados"
          valor={claveOrden}
          opciones={Object.entries(ORDENES).map(([valor, { nombre }]) => ({ valor, nombre }))}
          cambiar={(valor) => cambiar("orden", valor)}
        />
      </div>
      <p className="catalogo_total" role="status">
        {visibles.length === 1 ? "1 juego" : `${visibles.length} juegos`}
      </p>
      {visibles.length > 0 ? (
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
