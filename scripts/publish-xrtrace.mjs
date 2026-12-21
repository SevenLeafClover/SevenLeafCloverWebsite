// Publishes the XR Trace tour to sevenleafclovergames.com/xrtrace/ without storing it in git.
//
//   npm run publish:xrtrace
//
// 1. Builds the viewer with the tour published from XRTrace Studio into public/xrtrace/
//    (scripts/sync-xrtrace.mjs; that folder is git-ignored and only used for local testing).
// 2. Packs it into xrtrace.tar and uploads it to the "xrtrace-tour" GitHub release of this repo,
//    replacing the previous package: only the latest tour is ever kept.
// 3. Starts the "Deploy to GitHub Pages" workflow, which downloads that package into dist/xrtrace/.
//
// Needs GitHub CLI logged in once (gh auth login).
import { execFileSync, execSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const RELEASE = "xrtrace-tour";
const ASSET = "xrtrace.tar";

const gh = ["gh", "C:/Program Files/GitHub CLI/gh.exe"].find((candidate) => {
  try {
    execFileSync(candidate, ["--version"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
});
if (!gh) {
  console.error("publish-xrtrace: GitHub CLI (gh) not found. Install it and run: gh auth login");
  process.exit(1);
}
const run = (args, options = {}) => execFileSync(gh, args, { cwd: root, stdio: "inherit", ...options });

// 1. Build the viewer + tour.
execSync("node scripts/sync-xrtrace.mjs", { cwd: root, stdio: "inherit" });

// 2. Pack and replace the release asset.
const folder = resolve(root, "public/xrtrace");
if (!existsSync(join(folder, "index.html"))) {
  console.error("publish-xrtrace: public/xrtrace/index.html is missing after the build.");
  process.exit(1);
}
const work = mkdtempSync(join(tmpdir(), "xrtrace-"));
const tarPath = join(work, ASSET);
try {
  // On Windows use the system tar: Git's GNU tar reads "C:" in a path as a remote host.
  const tar = process.platform === "win32" ? join(process.env.SystemRoot ?? "C:/Windows", "System32", "tar.exe") : "tar";
  execFileSync(tar, ["-cf", tarPath, "-C", folder, "."], { stdio: "inherit" });
  console.log(`publish-xrtrace: package ${(statSync(tarPath).size / 1048576).toFixed(1)} MB`);

  let exists = true;
  try {
    execFileSync(gh, ["release", "view", RELEASE], { cwd: root, stdio: "ignore" });
  } catch {
    exists = false;
  }
  if (!exists) {
    run([
      "release", "create", RELEASE,
      "--title", "XR-Trace tour (latest)",
      "--notes", "Package served at /xrtrace/. Replaced by `npm run publish:xrtrace`; do not delete.",
      "--latest=false",
    ]);
  }
  run(["release", "upload", RELEASE, tarPath, "--clobber"]);
} finally {
  rmSync(work, { recursive: true, force: true });
}

// 3. Redeploy the site so it picks up the new package.
run(["workflow", "run", "deploy.yml", "--ref", "main"]);
console.log("publish-xrtrace: uploaded; the site redeploys in a couple of minutes.");
