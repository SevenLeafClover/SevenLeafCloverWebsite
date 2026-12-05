import { renderToString } from "react-dom/server";
import App from "./app/App";
import { LANGS, LANG_PATH, LOCALE, strings, type Lang } from "./app/i18n";

/** Used at build time by scripts/prerender.mjs to write one HTML page per language. */
export function render(lang: Lang) {
  return renderToString(<App lang={lang} />);
}

export { LANGS, LANG_PATH, LOCALE, strings };
