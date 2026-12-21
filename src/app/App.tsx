import { useEffect, useRef } from "react";
import { MobileNav, SideNav, useActiveSection, useWheelSectionScroll } from "./components/Nav";
import { strings, type Lang } from "./i18n";
import Hero from "./sections/Hero";
import RebelEngine from "./sections/RebelEngine";
import Banqueteers from "./sections/Banqueteers";
import XrTrace from "./sections/XrTrace";
import Outsourcing from "./sections/Outsourcing";
import Team from "./sections/Team";
import Contact from "./sections/Contact";

/**
 * The whole page. `lang` comes from the URL ("/" or "/es/"); the build
 * pre-renders one HTML file per language (see scripts/prerender.mjs).
 */
export default function App({ lang }: { lang: Lang }) {
  const t = strings[lang];
  const scrollerRef = useRef<HTMLDivElement>(null);
  const active = useActiveSection(scrollerRef);
  useWheelSectionScroll(scrollerRef);

  // The page scrolls inside a container, so the browser doesn't jump to #section on load.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div ref={scrollerRef} className="h-svh overflow-y-auto scroll-smooth md:snap-y md:snap-mandatory bg-[#0f0021]">
      <MobileNav active={active} t={t} lang={lang} />
      <SideNav active={active} t={t} />
      <main>
        <Hero t={t} lang={lang} />
        <RebelEngine t={t} />
        <Banqueteers t={t} />
        <XrTrace t={t} />
        <Outsourcing t={t} />
        <Team t={t} />
        <Contact t={t} />
      </main>
    </div>
  );
}
