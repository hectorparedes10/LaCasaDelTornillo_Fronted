// src/index.js
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App"; // Tu componente principal
import "./index.css"; // Estilos globales opcionales

// Seleccionamos el div con id "root" en index.html
const container = document.getElementById("root");
const root = createRoot(container);

// Renderizamos la aplicación
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
