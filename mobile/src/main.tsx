import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@mobile/index.css";
import { App } from "@mobile/App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
