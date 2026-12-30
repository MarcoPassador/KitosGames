const Palanca = ({ lado }) => (
  <svg className="palanca" viewBox="0 0 120 124" aria-hidden="true">
    <ellipse className="palanca_base" cx="60" cy="102" rx="52" ry="18" />
    <ellipse className="palanca_goma" cx="60" cy="98" rx="24" ry="9" />
    <g className={`palanca_mango palanca_mango-${lado}`}>
      <path d="M55 40h10l2 58H53z" />
      <circle cx="60" cy="28" r="26" />
      <ellipse className="palanca_brillo" cx="51" cy="18" rx="8" ry="6" />
    </g>
  </svg>
);

export default Palanca;
