import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { ToastContainer } from "react-toastify";
import App from "./App.tsx";
import AuthStateManager from "./common/components/AuthStateManager.tsx";
import { AuthProvider } from "./contexts/AuthContext.tsx";
import "./custom-phone-input.css";
import "./index.css";
import { setupAxios } from "./lib/ApiClient.ts";
import "./student.css";
setupAxios(axios);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <ToastContainer autoClose={false} />
      <AuthStateManager />
      <App />
    </AuthProvider>
  </StrictMode>,
);

const removeLoader = () => {
  const loader = document.getElementById("initial-loader");
  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.remove();
    }, 500); // Wait for the fade-out transition
  }
};
removeLoader();
