import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Routes } from "./pages/Routes";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Routes />
  </StrictMode>
);
