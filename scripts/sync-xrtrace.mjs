// Builds the XR Trace 360 viewer with the tour currently published from XRTrace Studio.
//
//   npm run sync:xrtrace                  -> public/xrtrace/ (served at /xrtrace/, to try it locally)
//   node scripts/sync-xrtrace.mjs --out <folder> [--noindex]
//
// --out      builds into another folder (used by publish-xrtrace.mjs for previews)
// --noindex  tells search engines not to index the page (client previews)
//
// The build uses relative paths, so the folder works at any address.
// The viewer project is expected at ../XR-Trace-Root/XRTrace/web-viewer;
// set XRTRACE_VIEWER to use another folder.
import { execSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const viewer = resolve(process.env.XRTRACE_VIEWER ?? resolve(root, "../XR-Trace-Root/XRTrace/web-viewer"));
const args = process.argv.slice(2);
const outIndex = args.indexOf("--out");
const outDir = outIndex >= 0 ? resolve(args[outIndex + 1]) : resolve(root, "public/xrtrace");
const noindex = args.includes("--noindex");

const tourJson = resolve(viewer, "public/tour/tour.json");
if (!existsSync(tourJson)) {
  console.error(`sync-xrtrace: no tour found at ${tourJson}`);
  process.exit(1);
}
if (!existsSync(resolve(viewer, "node_modules"))) {
  execSync("npm ci", { cwd: viewer, stdio: "inherit" });
}

// Builds straight into the target folder, so the viewer's own dist/ (Studio's upload folder) is left alone.
execSync(`npx vite build --base=./ --outDir "${outDir}" --emptyOutDir`, { cwd: viewer, stdio: "inherit" });

if (noindex) {
  for (const page of ["index.html", "webgpu-panorama.html"]) {
    const file = join(outDir, page);
    if (!existsSync(file)) continue;
    const html = readFileSync(file, "utf8");
    if (!html.includes('name="robots"')) {
      writeFileSync(file, html.replace("<head>", '<head>\n    <meta name="robots" content="noindex, nofollow" />'));
    }
  }
}

const tourName = JSON.parse(readFileSync(tourJson, "utf8")).tourName ?? "?";
console.log(`sync-xrtrace: tour "${tourName}" built into ${outDir}${noindex ? " (noindex)" : ""}`);
