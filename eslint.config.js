import js from "@eslint/js";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";

export default [
  { ignores: ["dist", "v1/src"] },
  js.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    files: ["src/**/*.{js,jsx}", "v1/ajustes/*.jsx"],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  { files: ["*.js", "scripts/*.js", "v1/*.js", "v1/ajustes/*.js"], languageOptions: { globals: globals.node } },
  { files: ["e2e/**/*.js"], languageOptions: { globals: globals.browser } },
];
