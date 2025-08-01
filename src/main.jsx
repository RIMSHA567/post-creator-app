import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// bootstrap css
import "bootstrap/dist/css/bootstrap.min.css";
// ✅ Bootstrap JS Bundle (needed htmlFor dropdown, offcanvas etc.)
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
