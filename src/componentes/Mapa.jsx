import { useRef, useState } from "react";
import { FAMILIAS } from "../datos/familias";
import { ETIQUETAS, nombrarConstelacion, tieneEtiqueta } from "../datos/mapa";
import { contarRespuesta, GUSTOS } from "../datos/preguntas";
import { ordenar } from "../datos/recomendador";
import { useEncendido } from "../utiles/useEncendido";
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
  const pasos = respuestas.length + 1;
  const [paso, terminar] = useEncendido(cielo, pasos);
  const avance = paso / pasos;

  const ubicables = juegos.filter(({ traits, players }) => traits && players);
  const orden = ordenar(ubicables, respuestas);
  const podio = orden.slice(0, 3).map(({ juego }) => juego);
  const encendido = paso === pasos;
  const parcial = encendido ? orden : ordenar(ubicables, respuestas.slice(0, paso));
  const puestos = new Map(parcial.map(({ juego }, i) => [juego.id, i]));
  const juego = elegido ?? podio[0];
  const etiqueta = ETIQUETAS.find(({ clave }) => clave === ver);

  const iluminar = ({ id, traits }) => {
    if (ver === TODO) return LUZ_TODO;
    if (etiqueta) return LUZ_AFINIDAD[traits[etiqueta.grupo][etiqueta.valor] ?? 0];
    if (!puestos.has(id)) return 0;
    return (1 - puestos.get(id) / parcial.length) ** 2 * avance;
  };

  const elegir = (otro) => {
    terminar();
    setElegido(otro);
  };

  const cambiarVer = (clave) => {
    terminar();
    setVer(clave);
  };

  const saltar = (evento) => {
    evento.currentTarget.closest(".mapa").focus({ preventScroll: true });
    terminar();
  };

  const verEtiqueta = (clave) => {
    cambiarVer(clave);
    cielo.current.scrollIntoView({ block: "nearest" });
  };

  return (
    <>
      <div className="mapa_barra">
        <div>
          <h2 className="titulo mapa_titulo">
            <span className="maquina_dato">Tu mapa de juegos</span>
            {encendido ? nombrarConstelacion(respuestas) : "Armando tu cielo"}
          </h2>
          <p className="mapa_nota" role="status">
            {encendido ? (
              describir(ver, etiqueta, ubicables)
            ) : (
              <span aria-hidden="true">{contarRespuesta(respuestas, paso - 1)}</span>
            )}
          </p>
        </div>
        <div className="campo">
          <label htmlFor="mapa-ver">Qué estrellas brillan</label>
          <select id="mapa-ver" value={ver} onChange={(evento) => cambiarVer(evento.target.value)}>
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

      <div className="mapa_tuyos">
        {!encendido && (
          <button className="boton boton-linea mapa_saltar" onClick={saltar}>
            Saltar
          </button>
        )}
        <ol className="mapa_podio" aria-label="Tu constelación" hidden={!encendido}>
          {podio.map((otro, i) => (
            <li key={otro.id}>
              <button aria-current={otro === juego} onClick={() => elegir(otro)}>
                <span className="mapa_puesto">{i + 1}</span>
                {otro.name}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="mapa_cuerpo">
        <Cielo
          ref={cielo}
          juegos={ubicables}
          podio={podio}
          elegido={juego}
          elegir={elegir}
          avance={avance}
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
          evaluado={orden.find((evaluado) => evaluado.juego === juego)}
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
