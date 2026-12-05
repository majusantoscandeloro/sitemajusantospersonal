import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

try {
  const app = <App />;
  if (rootElement.hasAttribute("data-hydrate")) {
    hydrateRoot(rootElement, app);
  } else {
    createRoot(rootElement).render(app);
  }
} catch (error) {
  console.error("Failed to render app:", error);
  if (rootElement) {
    rootElement.innerHTML = `
      <div style="padding: 20px; color: red; font-family: sans-serif;">
        <h1>Erro ao carregar aplicação</h1>
        <p>Verifique o console para mais detalhes.</p>
        <pre>${error instanceof Error ? error.message : String(error)}</pre>
      </div>
    `;
  }
}
