import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { EventModalProvider } from "./context/EventModalContext";

import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <EventModalProvider>
        <App />
      </EventModalProvider>
    </BrowserRouter>
  </StrictMode>
);