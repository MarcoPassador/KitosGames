import { faPlaystation, faXbox } from "@fortawesome/free-brands-svg-icons";
import { faDesktop } from "@fortawesome/free-solid-svg-icons";

const consolaPortatil = {
  prefix: "propio",
  iconName: "consola-portatil",
  icon: [
    512,
    512,
    [],
    "",
    "M96 112H416A80 80 0 0 1 496 192V320A80 80 0 0 1 416 400H96A80 80 0 0 1 16 320V192A80 80 0 0 1 96 112ZM144 152V360H368V152ZM80 176A28 28 0 0 0 80 232A28 28 0 0 0 80 176ZM432 280A28 28 0 0 0 432 336A28 28 0 0 0 432 280Z",
  ],
};

// "tambien" es la consola anterior cuyos juegos funcionan en la nueva
export const MARCAS = [
  { id: "pc", nombre: "PC", icono: faDesktop, consolas: [{ id: "pc", nombre: "PC" }] },
  {
    id: "playstation",
    nombre: "PlayStation",
    icono: faPlaystation,
    consolas: [
      { id: "ps5", nombre: "PS5", tambien: "ps4" },
      { id: "ps4", nombre: "PS4" },
    ],
  },
  {
    id: "xbox",
    nombre: "Xbox",
    icono: faXbox,
    consolas: [
      { id: "xboxseries", nombre: "Xbox Series X|S", tambien: "xboxone" },
      { id: "xboxone", nombre: "Xbox One" },
    ],
  },
  {
    id: "nintendo",
    nombre: "Nintendo",
    icono: consolaPortatil,
    consolas: [
      { id: "switch2", nombre: "Switch 2", tambien: "switch" },
      { id: "switch", nombre: "Switch" },
    ],
  },
];

export const PLATAFORMAS = MARCAS.flatMap(({ icono, consolas }) =>
  consolas.map((consola) => ({ ...consola, icono }))
);

export const buscarPlataforma = (id) => PLATAFORMAS.find((plataforma) => plataforma.id === id);

const CATEGORIAS = [
  ...PLATAFORMAS.map(({ id, nombre }) => ({ id, nombre, consolas: [id] })),
  ...MARCAS.filter(({ consolas }) => consolas.length > 1).map(({ id, nombre, consolas }) => ({
    id,
    nombre,
    consolas: consolas.map((consola) => consola.id),
  })),
];

export const RUTAS_CATEGORIAS = CATEGORIAS.map(({ id }) => id);

export const buscarCategoria = (id) => CATEGORIAS.find((categoria) => categoria.id === id);
