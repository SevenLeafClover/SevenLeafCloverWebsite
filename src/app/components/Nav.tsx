import { useEffect, useState } from "react";
import companyLogoSmall from "../../assets/logo-128.webp";
import type { Lang, Strings } from "../i18n";
import LanguageSwitch from "./LanguageSwitch";
import { focusRing } from "./ui";

export const sectionIds = ["home", "rebel-engine", "banqueteers", "xr-trace", "outsourcing", "team", "contact"] as const;
type SectionId = (typeof sectionIds)[number];

function sectionLabels(t: Strings): Record<SectionId, string> {
  return {
    home: t.nav.home,
    "rebel-engine": "Rebel Engine",
    banqueteers: "Banqueteers",
    "xr-trace": "XR-Trace",
    outsourcing: t.outsourcing.title,
    team: t.nav.team,
    contact: t.nav.contact,
  };
}

/** Tracks which section crosses the middle of the scroll container. */
export function useActiveSection(rootRef: { current: HTMLElement | null }) {
  const [active, setActive] = useState<string>(sectionIds[0]);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { root, rootMargin: "-50% 0px -50% 0px" },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [rootRef]);
  return active;
}

/**
 * On desktop, one wheel gesture moves exactly one section. A section taller
 * than the viewport scrolls normally until its edge is reached. Further wheel
 * events (trackpad momentum, a fast spin) are swallowed while the page moves.
 */
export function useWheelSectionScroll(rootRef: { current: HTMLElement | null }) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    let lockedUntil = 0;

    const onWheel = (e: WheelEvent) => {
      if (!desktop.matches || e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const now = performance.now();
      if (now < lockedUntil) {
        e.preventDefault();
        lockedUntil = Math.max(lockedUntil, now + 150);
        return;
      }

      const sections = sectionIds
        .map((id) => document.getElementById(id))
        .filter((el): el is HTMLElement => el !== null);
      const top = root.scrollTop;
      let index = 0;
      sections.forEach((el, i) => {
        if (el.offsetTop <= top + 2) index = i;
      });
      const current = sections[index];
      const dir = Math.sign(e.deltaY);

      // Inside a tall section: let the browser scroll until its edge.
      if (dir > 0 && top + root.clientHeight < current.offsetTop + current.offsetHeight - 2) return;
      if (dir < 0 && top > current.offsetTop + 2) return;

      const target = sections[index + dir];
      if (!target) return;
      e.preventDefault();
      lockedUntil = now + 800;
      root.scrollTo({ top: target.offsetTop, behavior: "smooth" });
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, [rootRef]);
}

export function SideNav({ active, t }: { active: string; t: Strings }) {
  const labels = sectionLabels(t);
  return (
    <nav
      aria-label={t.nav.sections}
      className="group/nav hidden md:flex fixed left-2 top-1/2 -translate-y-1/2 z-50 flex-col gap-4 py-8 pl-4 pr-48 pointer-events-none"
    >
      {sectionIds.map((id) => {
        const isActive = id === active;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-label={labels[id]}
            aria-current={isActive ? "true" : undefined}
            className={`pointer-events-auto relative flex items-center rounded-full ${focusRing}`}
          >
            <span
              className={`w-5 h-5 rounded-full border border-white/70 transition-all duration-300 ${
                isActive ? "bg-white scale-110" : "bg-white/30 group-hover/nav:bg-white/60"
              }`}
            />
            <span className="absolute left-7 text-base text-white whitespace-nowrap bg-black/60 backdrop-blur-sm px-2 py-1 rounded opacity-0 -translate-x-1 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 group-focus-within/nav:opacity-100 group-focus-within/nav:translate-x-0 transition-all duration-200">
              {labels[id]}
            </span>
          </a>
        );
      })}
    </nav>
  );
}

export function MobileNav({ active, t, lang }: { active: string; t: Strings; lang: Lang }) {
  const [open, setOpen] = useState(false);
  const labels = sectionLabels(t);
  return (
    <header className="md:hidden fixed inset-x-0 top-0 z-50">
      <div className="flex items-center justify-between px-4 h-14 bg-black/50 backdrop-blur-md">
        <a href="#home" onClick={() => setOpen(false)} aria-label={t.nav.homeLink}>
          <img src={companyLogoSmall} alt="" width={36} height={36} className="w-9 h-9" />
        </a>
        <div className="flex items-center gap-2">
          <LanguageSwitch lang={lang} label={t.nav.language} />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded focus-visible:outline-2 focus-visible:outline-white"
          >
            <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-white transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label={t.nav.sections}
        className={`${open ? "flex" : "hidden"} flex-col bg-black/85 backdrop-blur-md px-6 py-4 gap-1`}
      >
        {sectionIds.map((id) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            aria-current={id === active ? "true" : undefined}
            className={`py-3 text-xl border-b border-white/10 last:border-0 ${
              id === active ? "text-white" : "text-purple-200"
            }`}
          >
            {labels[id]}
          </a>
        ))}
      </nav>
    </header>
  );
}
