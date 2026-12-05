import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./app/App.tsx";
import { langFromPath, langRedirect } from "./app/i18n";
import "./styles/index.css";

const redirect = langRedirect(window.location);

if (redirect) {
  window.location.replace(redirect);
} else {
  const root = document.getElementById("root")!;
  const app = <App lang={langFromPath(window.location.pathname)} />;
  // Production pages arrive pre-rendered (scripts/prerender.mjs); the dev server sends an empty root.
  if (root.hasChildNodes()) hydrateRoot(root, app);
  else createRoot(root).render(app);
}
