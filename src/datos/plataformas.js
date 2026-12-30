import { faPlaystation, faXbox } from "@fortawesome/free-brands-svg-icons";
import { faDesktop } from "@fortawesome/free-solid-svg-icons";

export const PLATAFORMAS = [
  { id: "pc", nombre: "PC", icono: faDesktop },
  { id: "ps4", nombre: "PS4", icono: faPlaystation },
  { id: "xbox", nombre: "Xbox One", icono: faXbox },
];

export const buscarPlataforma = (id) => PLATAFORMAS.find((plataforma) => plataforma.id === id);
