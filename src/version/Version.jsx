import "./version.css";

const VERSIONES = [
  { numero: "1.0", anio: 2022 },
  { numero: "2.0", anio: 2026 },
];

const Version = ({ actual, otra, quieta = false }) => (
  <nav className={quieta ? "version version-quieta" : "version"} aria-label="Versión del sitio">
    Versión
    {VERSIONES.map(({ numero, anio }) =>
      numero === actual ? (
        <span key={numero} aria-current="true" title={`Diseño de ${anio}`}>
          {numero}
        </span>
      ) : (
        <a key={numero} href={otra} title={`Ver el diseño de ${anio}`}>
          {numero}
        </a>
      )
    )}
  </nav>
);

export default Version;
