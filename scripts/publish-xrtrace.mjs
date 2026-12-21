// Publishes XR Trace tours on sevenleafclovergames.com without storing them in git.
//
//   npm run publish:xrtrace                              the public demo, at /xrtrace/
//   npm run publish:xrtrace -- --preview <name>          a client preview, at /xrtrace/p/<code>/
//   npm run publish:xrtrace -- --remove-preview <name>   takes a preview down
//   npm run publish:xrtrace -- --list                    lists the demo and the previews with their links
//
// It publishes the tour currently published from XRTrace Studio (Publicar), so open and publish
// the right scene in Unity first. Each tour is one package in the "xrtrace-tour" GitHub release of
// this repo; publishing again replaces it, so only the latest version of each tour is kept.
// Previews get a random code the first time and keep it on every update, so their link never changes.
// They are hidden (not linked from the site, noindex), not protected: anyone with the link can open them.
// After uploading, it starts the "Deploy to GitHub Pages" workflow, which unpacks every package.
//
// Needs GitHub CLI logged in once (gh auth login).
import { execFileSync, execSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://sevenleafclovergames.com";
const RELEASE = "xrtrace-tour";
const DEMO_ASSET = "xrtrace.tar";
// Preview packages are named preview--<name>--<code>.tar
const PREVIEW = /^preview--([a-z0-9-]+)--([a-z0-9]+)\.tar$/;

const fail = (message) => {
  console.error(`publish-xrtrace: ${message}`);
  process.exit(1);
};

const gh = ["gh", "C:/Program Files/GitHub CLI/gh.exe"].find((candidate) => {
  try {
    execFileSync(candidate, ["--version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
});
if (!gh) fail("GitHub CLI (gh) not found. Install it and run: gh auth login");
const run = (args) => execFileSync(gh, args, { cwd: root, stdio: "inherit" });
const read = (args) => execFileSync(gh, args, { cwd: root, encoding: "utf8" });

function releaseAssets() {
  try {
    return JSON.parse(read(["release", "view", RELEASE, "--json", "assets"])).assets.map((asset) => asset.name);
  } catch {
    return null; // no release yet
  }
}

function previews(assets) {
  return (assets ?? []).map((name) => name.match(PREVIEW)).filter(Boolean).map(([file, name, code]) => ({ file, name, code }));
}

const redeploy = () => run(["workflow", "run", "deploy.yml", "--ref", "main"]);

// --- Arguments --------------------------------------------------------------------------------
const args = process.argv.slice(2);
const valueOf = (flag) => {
  const index = args.indexOf(flag);
  if (index < 0) return undefined;
  const value = args[index + 1];
  if (!value || value.startsWith("--")) fail(`${flag} needs a name, e.g. ${flag} cliente-x`);
  if (!/^[a-z0-9-]+$/.test(value) || value.includes("--")) fail(`use lowercase letters, numbers and single dashes for the name ("${value}")`);
  return value;
};
const previewName = valueOf("--preview");
const removeName = valueOf("--remove-preview");

// --- List ---------------------------------------------------------------------------------------
if (args.includes("--list")) {
  const assets = releaseAssets();
  console.log(assets?.includes(DEMO_ASSET) ? `demo        ${SITE}/xrtrace/` : "demo        (not published)");
  for (const preview of previews(assets)) console.log(`${preview.name.padEnd(12)}${SITE}/xrtrace/p/${preview.code}/`);
  process.exit(0);
}

// --- Remove a preview ---------------------------------------------------------------------------
if (removeName) {
  const found = previews(releaseAssets()).filter((preview) => preview.name === removeName);
  if (found.length === 0) fail(`there is no preview called "${removeName}" (see --list)`);
  for (const preview of found) run(["release", "delete-asset", RELEASE, preview.file, "--yes"]);
  redeploy();
  console.log(`publish-xrtrace: preview "${removeName}" removed; its link stops working after the redeploy.`);
  process.exit(0);
}

// --- Publish the demo or a preview --------------------------------------------------------------
const assets = releaseAssets();
let asset = DEMO_ASSET;
let url = `${SITE}/xrtrace/`;
if (previewName) {
  const existing = previews(assets).find((preview) => preview.name === previewName);
  const code = existing?.code ?? randomBytes(6).toString("hex"); // 12 characters, keeps the link unguessable
  asset = `preview--${previewName}--${code}.tar`;
  url = `${SITE}/xrtrace/p/${code}/`;
}

const work = mkdtempSync(join(tmpdir(), "xrtrace-"));
try {
  const folder = join(work, "site");
  execSync(`node scripts/sync-xrtrace.mjs --out "${folder}"${previewName ? " --noindex" : ""}`, { cwd: root, stdio: "inherit" });
  if (!existsSync(join(folder, "index.html"))) fail("the viewer build has no index.html.");

  const tarPath = join(work, asset);
  // On Windows use the system tar: Git's GNU tar reads "C:" in a path as a remote host.
  const tar = process.platform === "win32" ? join(process.env.SystemRoot ?? "C:/Windows", "System32", "tar.exe") : "tar";
  execFileSync(tar, ["-cf", tarPath, "-C", folder, "."], { stdio: "inherit" });
  console.log(`publish-xrtrace: package ${(statSync(tarPath).size / 1048576).toFixed(1)} MB`);

  if (!assets) {
    run([
      "release", "create", RELEASE,
      "--title", "XR-Trace tours (latest)",
      "--notes", "Packages served at /xrtrace/ (demo) and /xrtrace/p/<code>/ (client previews). Replaced by `npm run publish:xrtrace`; do not delete.",
      "--latest=false",
    ]);
  }
  run(["release", "upload", RELEASE, tarPath, "--clobber"]);
} finally {
  rmSync(work, { recursive: true, force: true });
}

redeploy();
console.log(`publish-xrtrace: uploaded ${previewName ? `preview "${previewName}"` : "the demo"}; in a couple of minutes it is at ${url}`);
