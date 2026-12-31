import { useRef, useState } from "react";
import { FAMILIAS } from "../datos/familias";
import { ETIQUETAS, nombrarConstelacion, tieneEtiqueta } from "../datos/mapa";
import { GUSTOS } from "../datos/preguntas";
import { ordenar } from "../datos/recomendador";
import Cielo from "./Cielo";
import "./mapa.css";
import PanelMapa from "./PanelMapa";

const TODO = "todo";
const LUZ_TODO = 0.45;
const LUZ_AFINIDAD = [0, 0.08, 0.6, 1];

const describir = (ver, etiqueta, juegos) => {
  if (ver === TODO) return `Los ${juegos.length} juegos de la tienda, agrupados por género.`;
  if (!etiqueta) return "Cuanto más brilla una estrella, más se parece a lo que buscás.";
  const cantidad = juegos.filter((juego) => tieneEtiqueta(juego, etiqueta)).length;
  return `Brillan los ${cantidad} juegos con la etiqueta “${etiqueta.nombre}”.`;
};

const Mapa = ({ juegos, respuestas }) => {
  const [ver, setVer] = useState("");
  const [elegido, setElegido] = useState(null);
  const cielo = useRef(null);

  const ubicables = juegos.filter(({ traits, players }) => traits && players);
  const orden = ordenar(ubicables, respuestas);
  const podio = orden.slice(0, 3).map(({ juego }) => juego);
  const puestos = new Map(orden.map(({ juego }, i) => [juego.id, i]));
  const juego = elegido ?? podio[0];
  const etiqueta = ETIQUETAS.find(({ clave }) => clave === ver);

  const iluminar = ({ id, traits }) => {
    if (ver === TODO) return LUZ_TODO;
    if (etiqueta) return LUZ_AFINIDAD[traits[etiqueta.grupo][etiqueta.valor] ?? 0];
    return puestos.has(id) ? (1 - puestos.get(id) / orden.length) ** 2 : 0;
  };

  const verEtiqueta = (clave) => {
    setVer(clave);
    cielo.current.scrollIntoView({ block: "nearest" });
  };

  return (
    <>
      <div className="mapa_barra">
        <div>
          <h2 className="titulo mapa_titulo">
            <span className="maquina_dato">Tu mapa de juegos</span>
            {nombrarConstelacion(respuestas)}
          </h2>
          <p role="status">{describir(ver, etiqueta, ubicables)}</p>
        </div>
        <div className="campo">
          <label htmlFor="mapa-ver">Qué estrellas brillan</label>
          <select id="mapa-ver" value={ver} onChange={(evento) => setVer(evento.target.value)}>
            <option value="">Según tus respuestas</option>
            <option value={TODO}>Todas por igual</option>
            {GUSTOS.map(({ id, titulo }) => (
              <optgroup key={id} label={titulo}>
                {ETIQUETAS.filter(({ grupo }) => grupo === id).map(({ clave, nombre }) => (
                  <option key={clave} value={clave}>
                    {nombre}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
      </div>

      <ol className="mapa_podio" aria-label="Tu constelación">
        {podio.map((otro, i) => (
          <li key={otro.id}>
            <button aria-current={otro === juego} onClick={() => setElegido(otro)}>
              <span className="mapa_puesto">{i + 1}</span>
              {otro.name}
            </button>
          </li>
        ))}
      </ol>

      <div className="mapa_cuerpo">
        <Cielo
          ref={cielo}
          juegos={ubicables}
          podio={podio}
          elegido={juego}
          elegir={setElegido}
          iluminar={iluminar}
          estaHueca={({ id }) => !puestos.has(id)}
        />
        <ul className="mapa_familias" aria-label="Colores del mapa">
          {FAMILIAS.map(({ id, nombre, color }) => (
            <li key={id} style={{ "--color": color }}>
              {nombre}
            </li>
          ))}
          <li className="mapa_hueca">No lo podés jugar así</li>
        </ul>
        <PanelMapa
          juego={juego}
          evaluado={orden[puestos.get(juego.id)]}
          puesto={podio.indexOf(juego)}
          respuestas={respuestas}
          ver={ver}
          verEtiqueta={verEtiqueta}
        />
      </div>
    </>
  );
};

export default Mapa;
