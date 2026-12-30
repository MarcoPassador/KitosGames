import { useId } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { useJuegos } from "../contextos/JuegosContext";
import { buscarCategoria, MARCAS } from "../datos/plataformas";
import { simplificar } from "../utiles/formato";
import { Aviso } from "./Aviso";
import TarjetaJuego from "./TarjetaJuego";

const PRECIOS = [
  { valor: "0-4000", nombre: "Hasta $4.000", minimo: 0, maximo: 4000 },
  { valor: "4001-6000", nombre: "$4.001 a $6.000", minimo: 4001, maximo: 6000 },
  { valor: "6001-7000", nombre: "$6.001 a $7.000", minimo: 6001, maximo: 7000 },
  { valor: "7001-", nombre: "Más de $7.000", minimo: 7001, maximo: Infinity },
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
      (!rango || (price >= rango.minimo && price <= rango.maximo))
  );

  return orden ? visibles.sort(orden.comparar) : visibles;
};

const Selector = ({ nombre, valor, vacio, cambiar, children }) => {
  const id = useId();
  return (
    <div className="campo">
      <label htmlFor={id}>{nombre}</label>
      <select id={id} value={valor} onChange={(e) => cambiar(e.target.value)}>
        <option value="">{vacio}</option>
        {children}
      </select>
    </div>
  );
};

const Opcion = ({ id, nombre }) => <option value={id}>{nombre}</option>;

const Catalogo = ({ categoria = "", tituloTarjeta }) => {
  const { juegos } = useJuegos();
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
