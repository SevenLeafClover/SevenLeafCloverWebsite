import { LANGS, LANG_PATH, saveLang, type Lang } from "../i18n";
import { focusRing } from "./ui";

type Props = { lang: Lang; label: string; className?: string };

/** EN | ES links. Real links (not buttons) so search engines find both pages. */
export default function LanguageSwitch({ lang, label, className = "" }: Props) {
  return (
    <nav aria-label={label} className={`flex rounded-full border border-white/40 bg-black/40 backdrop-blur-sm p-0.5 ${className}`}>
      {LANGS.map((l) => (
        <a
          key={l}
          href={LANG_PATH[l]}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "page" : undefined}
          onClick={(e) => {
            saveLang(l);
            if (l === lang) {
              e.preventDefault();
              return;
            }
            // Keep the visitor on the same section in the other language.
            if (window.location.hash) {
              e.preventDefault();
              window.location.href = LANG_PATH[l] + window.location.hash;
            }
          }}
          className={`px-3 py-1 text-sm rounded-full uppercase transition-colors ${focusRing} ${
            l === lang ? "bg-white text-[#1a0038]" : "text-white hover:bg-white/15"
          }`}
        >
          {l}
        </a>
      ))}
    </nav>
  );
}
