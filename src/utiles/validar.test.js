import { expect, it } from "vitest";
import { validarEmail, validarNombre } from "./validar";

const validar = validarNombre("nombre");

it.each(["Ana", " José María ", "O'Brien", "Núñez-Ávila", "Li"])("acepta el nombre %j", (valor) => {
  expect(validar(valor)).toBe("");
});

it.each([
  ["", "Escribí"],
  ["   ", "Escribí"],
  ["A", "2 letras"],
  ["--", "2 letras"],
  ["Ana2", "solo puede tener letras"],
])("rechaza el nombre %j", (valor, motivo) => {
  expect(validar(valor)).toContain(motivo);
});

it.each(["ana@ejemplo.com", " a.b+c@sub.ejemplo.com.ar "])("acepta el email %j", (valor) => {
  expect(validarEmail(valor)).toBe("");
});

it.each(["", "ana", "ana@", "@ejemplo.com", "ana@ejemplo", "ana@ejemplo.", "ana@ejemplo..com", "a b@c.com", "a@b@c.com"])(
  "rechaza el email %j",
  (valor) => {
    expect(validarEmail(valor)).not.toBe("");
  }
);
