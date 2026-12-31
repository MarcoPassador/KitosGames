export const FAMILIAS = [
  { id: "aventuras", nombre: "Vivir aventuras", generos: ["Acción y aventura", "Aventura", "Terror"] },
  { id: "nivel", nombre: "Subir de nivel", generos: ["Rol", "Roguelike"] },
  {
    id: "pensar",
    nombre: "Pensar y armar",
    generos: ["Estrategia", "Puzles", "Simulación", "Supervivencia"],
  },
  {
    id: "reflejos",
    nombre: "Medir reflejos",
    generos: ["Plataformas", "Carreras", "Cooperativo", "Disparos", "Deportes", "Lucha"],
  },
];

export const buscarFamilia = (genero) => FAMILIAS.find(({ generos }) => generos.includes(genero));
