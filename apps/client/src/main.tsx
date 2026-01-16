import React from "react";
import ReactDOM from "react-dom/client";
import { initI18n } from "@repo/core/i18n";
import App from "./App";
import "./styles/globals.css";

// Initialize i18n before rendering
initI18n().then(() => {
    const rootElement = document.getElementById("root");
    if (!rootElement) {
        throw new Error("Root element not found");
    }

    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
});
