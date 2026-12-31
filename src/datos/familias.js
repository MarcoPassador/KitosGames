export const FAMILIAS = [
  { id: "aventuras", nombre: "Vivir aventuras", color: "#45b3cf", generos: ["Acción y aventura", "Aventura", "Terror"] },
  { id: "nivel", nombre: "Subir de nivel", color: "#a58be6", generos: ["Rol", "Roguelike"] },
  {
    id: "pensar",
    nombre: "Pensar y armar",
    color: "#82c96f",
    generos: ["Estrategia", "Puzles", "Simulación", "Supervivencia"],
  },
  {
    id: "reflejos",
    nombre: "Medir reflejos",
    color: "#ec8f5a",
    generos: ["Plataformas", "Carreras", "Cooperativo", "Disparos", "Deportes", "Lucha"],
  },
];

export const buscarFamilia = (genero) => FAMILIAS.find(({ generos }) => generos.includes(genero));
