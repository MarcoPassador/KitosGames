const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/;

export const validarNombre = (cual) => (valor) => {
  const texto = valor.trim();
  if (!texto) return `Escribí tu ${cual}.`;
  if (!/^[\p{L}\p{M}'’. -]+$/u.test(texto)) return `El ${cual} solo puede tener letras.`;
  if (texto.replace(/\P{L}/gu, "").length < 2) return `El ${cual} tiene que tener al menos 2 letras.`;
  return "";
};

export const validarEmail = (valor) => {
  const texto = valor.trim();
  if (!texto) return "Escribí tu email.";
  return EMAIL.test(texto) ? "" : "Revisá el email. Tiene que ser como ana@ejemplo.com.";
};
