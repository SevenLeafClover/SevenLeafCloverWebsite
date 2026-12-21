// Copies the XR Trace 360 viewer (with the tour published from XRTrace Studio)
// into public/xrtrace/, so the site serves it at sevenleafclovergames.com/xrtrace/.
//
// Run it after publishing the tour in Unity (XRTrace Studio › Publicar):
//   npm run sync:xrtrace
// The viewer project is expected at ../XR-Trace-Root/XRTrace/web-viewer;
// set XRTRACE_VIEWER to use another folder.
import { execSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const viewer = resolve(process.env.XRTRACE_VIEWER ?? resolve(root, "../XR-Trace-Root/XRTrace/web-viewer"));
const outDir = resolve(root, "public/xrtrace");

if (!existsSync(resolve(viewer, "public/tour/tour.json"))) {
  console.error(`sync-xrtrace: no tour found at ${viewer}/public/tour/tour.json`);
  process.exit(1);
}
if (!existsSync(resolve(viewer, "node_modules"))) {
  execSync("npm ci", { cwd: viewer, stdio: "inherit" });
}

// Builds straight into this site, so the viewer's own dist/ (Studio's upload folder) is left alone.
execSync(`npx vite build --base=/xrtrace/ --outDir "${outDir}" --emptyOutDir`, { cwd: viewer, stdio: "inherit" });
console.log(`sync-xrtrace: viewer copied to ${outDir}`);
