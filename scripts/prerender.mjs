// Writes one fully rendered HTML page per language after `vite build`:
//   dist/index.html     English
//   dist/es/index.html  Spanish
// Search engines and link previews then see real content and the right
// title/description in each language, and the browser hydrates it.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(root, "dist");
const serverDir = resolve(root, "dist-server");
const SITE = "https://sevenleafclovergames.com";

const { render, LANGS, LANG_PATH, LOCALE, strings } = await import(
  pathToFileURL(resolve(serverDir, "entry-server.js")).href
);

const template = readFileSync(resolve(dist, "index.html"), "utf8");

const escapeAttr = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Replace exactly one match, or fail the build so a template change can't silently break SEO. */
function replaceOnce(html, pattern, replacement, what) {
  const matches = html.match(new RegExp(pattern.source, pattern.flags.replace("g", "") + "g"));
  if (!matches || matches.length !== 1) {
    throw new Error(`prerender: expected exactly one ${what}, found ${matches ? matches.length : 0}`);
  }
  return html.replace(pattern, replacement);
}

for (const lang of LANGS) {
  const { title, description } = strings[lang].meta;
  const url = SITE + LANG_PATH[lang];
  const other = LANGS.find((l) => l !== lang);
  let html = template;

  html = replaceOnce(html, /<html lang="[^"]*">/, `<html lang="${lang}">`, "<html lang>");
  html = replaceOnce(html, /<title>[^<]*<\/title>/, () => `<title>${escapeAttr(title)}</title>`, "<title>");
  for (const [attr, name, value, what] of [
    ["name", "description", description, "meta description"],
    ["property", "og:title", title, "og:title"],
    ["property", "og:description", description, "og:description"],
    ["property", "og:url", url, "og:url"],
    ["property", "og:locale", LOCALE[lang], "og:locale"],
    ["property", "og:locale:alternate", LOCALE[other], "og:locale:alternate"],
    ["name", "twitter:title", title, "twitter:title"],
    ["name", "twitter:description", description, "twitter:description"],
  ]) {
    html = replaceOnce(
      html,
      new RegExp(`<meta ${attr}="${name}" content="[^"]*"\\s*/?>`),
      () => `<meta ${attr}="${name}" content="${escapeAttr(value)}" />`,
      what,
    );
  }
  html = replaceOnce(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, () => `<link rel="canonical" href="${url}" />`, "canonical");
  html = replaceOnce(html, /<div id="root"><\/div>/, () => `<div id="root">${render(lang)}</div>`, "#root");

  const outDir = resolve(dist, LANG_PATH[lang].replace(/^\//, ""));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(resolve(outDir, "index.html"), html);
  console.log(`prerendered ${LANG_PATH[lang]} (${lang})`);
}

rmSync(serverDir, { recursive: true, force: true });
