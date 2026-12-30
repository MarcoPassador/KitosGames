import "@fontsource/righteous/latin-400.css";
import "@fontsource/yantramanav/latin-400.css";
import "@fontsource/yantramanav/latin-500.css";
import "@fontsource/yantramanav/latin-700.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
