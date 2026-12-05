import { useEffect, useRef, useState } from "react";
import LazyVideo from "./LazyVideo";
import { LANGS, applyDocumentLang, detectLang, saveLang, strings, type Lang, type Strings } from "./i18n";
import companyLogo from "../assets/logo-512.webp";
import companyLogoSmall from "../assets/logo-128.webp";
import heroWebm from "../assets/hero.webm";
import heroMp4 from "../assets/hero.mp4";
import heroPoster from "../assets/hero-poster.webp";
import trailerWebm from "../assets/rebel-engine-trailer.webm";
import trailerMp4 from "../assets/rebel-engine-trailer.mp4";
import trailerPoster from "../assets/rebel-engine-trailer-poster.webp";
import rebelEngineLogo from "../assets/rebel-engine-logo.webp";
import rebelEngineBackground from "../assets/rebel-engine-bg.webp";
import banqueteersLogo from "../assets/banqueteers-logo.webp";
import banqueteersScreenshot from "../assets/banqueteers-screenshot-1280.webp";
import banqueteersScreenshotSmall from "../assets/banqueteers-screenshot-640.webp";
import teamPhoto from "../assets/team-1600.webp";
import teamPhotoSmall from "../assets/team-800.webp";
import montraluzLogo from "../assets/client-montraluz.webp";
import powerUpLogo from "../assets/client-powerup.webp";
import ephemeraLogo from "../assets/client-ephemera.webp";

const LINKS = {
  rebelEngineSteam: "https://store.steampowered.com/app/1977200/Rebel_Engine/",
  powerUpGooglePlay: "https://play.google.com/store/apps/details?id=com.powerup.powerupsurvivors",
  kernelHeartsSteam: "https://store.steampowered.com/app/2902170/",
  linkedin: "https://www.linkedin.com/company/seven-leaf-clover/",
  email: "sevenleafclover.srl@gmail.com",
};

const sectionIds = ["home", "rebel-engine", "banqueteers", "outsourcing", "team", "contact"] as const;

function sectionLabels(t: Strings): Record<(typeof sectionIds)[number], string> {
  return {
    home: t.nav.home,
    "rebel-engine": "Rebel Engine",
    banqueteers: "Banqueteers",
    outsourcing: t.outsourcing.title,
    team: t.nav.team,
    contact: t.nav.contact,
  };
}

type Client = {
  key: keyof Strings["outsourcing"]["work"];
  name: string;
  site: string;
  logo: { src: string; width: number; height: number };
  link?: { href: string; label: string };
};

const clients: Client[] = [
  {
    key: "montraluz",
    name: "Montraluz",
    site: "https://montraluz.com/",
    logo: { src: montraluzLogo, width: 480, height: 50 },
  },
  {
    key: "powerUp",
    name: "Power Up Orchestra",
    site: "https://poweruporchestra.com/",
    logo: { src: powerUpLogo, width: 186, height: 192 },
    link: { href: LINKS.powerUpGooglePlay, label: "Google Play" },
  },
  {
    key: "ephemera",
    name: "Ephemera Games",
    site: "https://ephemeragames.com/",
    logo: { src: ephemeraLogo, width: 192, height: 192 },
    link: { href: LINKS.kernelHeartsSteam, label: "Steam" },
  },
];

// TODO: review this list and the details (in i18n.ts) with the team.
const services = [
  { id: "fullDev", icon: "🎮" },
  { id: "design", icon: "🧩" },
  { id: "engines", icon: "🛠️" },
  { id: "art", icon: "🎨" },
  { id: "web", icon: "🌐" },
] as const;

type ServiceId = (typeof services)[number]["id"];

function Services({ t }: { t: Strings }) {
  const [openId, setOpenId] = useState<ServiceId | null>(null);
  const open = services.find((s) => s.id === openId);
  const openText = open && t.outsourcing.serviceItems[open.id];
  return (
    <div>
      <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {services.map((s) => {
          const isOpen = s.id === openId;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : s.id)}
                aria-expanded={isOpen}
                aria-controls="service-detail"
                className={`w-full h-full px-3 py-4 rounded-lg text-center transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isOpen ? "bg-white/25 ring-1 ring-white/60" : "bg-white/10 hover:bg-white/20"
                }`}
              >
                <span className="block text-2xl mb-1" aria-hidden="true">{s.icon}</span>
                <span className="block text-sm text-white leading-snug">{t.outsourcing.serviceItems[s.id].title}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div id="service-detail" aria-live="polite" className="mt-3">
        {open && openText ? (
          <div className="bg-white/10 rounded-lg p-5 md:p-6">
            <h4 className="text-xl text-white mb-2">
              <span aria-hidden="true">{open.icon} </span>
              {openText.title}
            </h4>
            <p className="text-purple-100 leading-relaxed max-w-3xl">{openText.detail}</p>
            {openText.tags && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {openText.tags.map((tag) => (
                  <li key={tag} className="text-sm text-white bg-white/15 rounded-full px-3 py-1">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <p className="text-sm text-purple-200/70 text-center">{t.outsourcing.servicesHint}</p>
        )}
      </div>
    </div>
  );
}

function LanguageSwitch({ lang, setLang, label, className = "" }: { lang: Lang; setLang: (l: Lang) => void; label: string; className?: string }) {
  return (
    <div role="group" aria-label={label} className={`flex rounded-full border border-white/40 bg-black/40 backdrop-blur-sm p-0.5 ${className}`}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={l === lang}
          lang={l}
          className={`px-3 py-1 text-sm rounded-full uppercase transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
            l === lang ? "bg-white text-[#1a0038]" : "text-white hover:bg-white/15"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function SteamIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z" />
    </svg>
  );
}

const buttonClass =
  "inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/30 px-5 py-2.5 text-white hover:bg-white/20 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** Tracks which section crosses the middle of the scroll container. */
function useActiveSection(rootRef: React.RefObject<HTMLElement | null>) {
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

function SideNav({ active, t }: { active: string; t: Strings }) {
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
            className="pointer-events-auto relative flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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

function MobileNav({ active, t, lang, setLang }: { active: string; t: Strings; lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false);
  const labels = sectionLabels(t);
  return (
    <header className="md:hidden fixed inset-x-0 top-0 z-50">
      <div className="flex items-center justify-between px-4 h-14 bg-black/50 backdrop-blur-md">
        <a href="#home" onClick={() => setOpen(false)} aria-label={t.nav.homeLink}>
          <img src={companyLogoSmall} alt="" width={36} height={36} className="w-9 h-9" />
        </a>
        <div className="flex items-center gap-2">
        <LanguageSwitch lang={lang} setLang={setLang} label={t.nav.language} />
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

const sectionBase = "relative min-h-svh px-6 flex flex-col justify-center";

export default function App() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const active = useActiveSection(scrollerRef);
  const [lang, setLangState] = useState<Lang>(detectLang);
  const t = strings[lang];

  const setLang = (l: Lang) => {
    setLangState(l);
    saveLang(l);
  };

  useEffect(() => applyDocumentLang(lang), [lang]);

  // The page scrolls inside a container, so the browser doesn't jump to #section on load.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <div
      ref={scrollerRef}
      className="h-svh overflow-y-auto scroll-smooth bg-[#0f0021]"
    >
      <MobileNav active={active} t={t} lang={lang} setLang={setLang} />
      <SideNav active={active} t={t} />

      <main>
        {/* Hero */}
        <section
          id="home"
          className={`${sectionBase} items-center text-white overflow-hidden`}
          style={{ background: "linear-gradient(135deg, #0f0021 0%, #1a0038 100%)" }}
        >
          <LazyVideo
            sources={[
              { src: heroWebm, type: "video/webm" },
              { src: heroMp4, type: "video/mp4" },
            ]}
            poster={heroPoster}
            className="absolute inset-0 w-full h-full object-cover scale-110 blur brightness-60"
          />
          <div className="absolute inset-0 bg-black/40" />
          <LanguageSwitch lang={lang} setLang={setLang} label={t.nav.language} className="hidden md:flex absolute top-6 right-6 z-20" />
          <h1 className="relative z-10 mb-8">
            <img
              src={companyLogo}
              alt="Seven Leaf Clover"
              width={256}
              height={256}
              fetchPriority="high"
              className="w-48 h-48 md:w-64 md:h-64 drop-shadow-[0_16px_48px_rgba(0,0,0,0.8)]"
            />
          </h1>
          <p className="relative z-10 text-2xl md:text-3xl text-center max-w-2xl text-purple-200 drop-shadow-[0_16px_48px_rgba(0,0,0,0.8)]">
            {t.hero.tagline}
          </p>
          <p className="relative z-10 mt-3 text-base md:text-lg text-center text-purple-100/80">
            {t.hero.subtitle}
          </p>
        </section>

        {/* Rebel Engine */}
        <section
          id="rebel-engine"
          aria-label="Rebel Engine"
          className={`${sectionBase} py-24 overflow-hidden`}
          style={{ background: "linear-gradient(135deg, #3b0f4d 0%, #4d1a60 100%)" }}
        >
          <div className="absolute inset-0 overflow-hidden">
            <img src={rebelEngineBackground} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover scale-110 blur-sm" />
          </div>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2>
                <img src={rebelEngineLogo} alt="Rebel Engine" width={900} height={412} loading="lazy" decoding="async" className="w-full h-auto max-w-sm md:max-w-md mb-6" />
              </h2>
              <p className="text-lg text-purple-100 leading-relaxed">{t.rebelEngine.description}</p>
              <p className="mt-3 text-sm text-purple-200/80">{t.rebelEngine.status}</p>
              <div className="mt-6">
                <a href={LINKS.rebelEngineSteam} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                  <SteamIcon className="w-6 h-6" />
                  {t.rebelEngine.steamButton}
                </a>
              </div>
            </div>
            <LazyVideo
              sources={[
                { src: trailerWebm, type: "video/webm" },
                { src: trailerMp4, type: "video/mp4" },
              ]}
              poster={trailerPoster}
              label={t.rebelEngine.trailerLabel}
              className="w-full aspect-video rounded-lg drop-shadow-[0_25px_60px_rgba(0,0,0,0.8)]"
            />
          </div>
        </section>

        {/* Banqueteers */}
        <section
          id="banqueteers"
          aria-label="Banqueteers"
          className={`${sectionBase} py-24`}
          style={{ background: "linear-gradient(135deg, #a7755f 0%, #b8886f 100%)" }}
        >
          <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1">
              <img
                src={banqueteersScreenshot}
                srcSet={`${banqueteersScreenshotSmall} 640w, ${banqueteersScreenshot} 1280w`}
                sizes="(min-width: 768px) 50vw, 100vw"
                alt={t.banqueteers.screenshotAlt}
                width={1280}
                height={720}
                loading="lazy"
                decoding="async"
                className="w-full h-auto rounded-lg shadow-2xl"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2>
                <img src={banqueteersLogo} alt="Banqueteers" width={900} height={199} loading="lazy" decoding="async" className="w-full h-auto max-w-sm md:max-w-md mb-6" />
              </h2>
              <p className="text-lg text-amber-50 leading-relaxed">{t.banqueteers.description}</p>
              <p className="mt-4 inline-block text-sm uppercase tracking-wide text-white bg-black/25 rounded-full px-3 py-1">
                {t.banqueteers.status}
              </p>
            </div>
          </div>
        </section>

        {/* Outsourcing */}
        <section
          id="outsourcing"
          aria-labelledby="outsourcing-title"
          className={`${sectionBase} py-24`}
          style={{ background: "linear-gradient(135deg, #24104a 0%, #33195f 100%)" }}
        >
          <div className="max-w-6xl mx-auto w-full">
            <h2 id="outsourcing-title" className="text-4xl text-white text-center mb-3">{t.outsourcing.title}</h2>
            <p className="text-lg text-purple-200 text-center max-w-2xl mx-auto mb-10">
              {t.outsourcing.intro}
            </p>

            <h3 className="text-2xl text-white mb-4">{t.outsourcing.clients}</h3>
            <ul className="grid md:grid-cols-3 gap-4 mb-12">
              {clients.map((c) => (
                <li key={c.name} className="bg-white/10 backdrop-blur-sm p-5 rounded-lg shadow-lg flex flex-col">
                  <a
                    href={c.site}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t.outsourcing.website(c.name)}
                    className="h-28 mb-4 flex items-center justify-center rounded opacity-90 hover:opacity-100 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <img
                      src={c.logo.src}
                      alt=""
                      width={c.logo.width}
                      height={c.logo.height}
                      loading="lazy"
                      decoding="async"
                      className="max-h-28 max-w-[80%] w-auto h-auto object-contain"
                    />
                  </a>
                  <h4 className="text-xl text-white mb-1">
                    <a
                      href={c.site}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                    >
                      {c.name}
                    </a>
                  </h4>
                  <p className="text-purple-200 leading-relaxed flex-1">{t.outsourcing.work[c.key]}</p>
                  {c.link && (
                    <a
                      href={c.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 self-start text-sm text-white underline underline-offset-4 decoration-white/40 hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                    >
                      {c.link.label} →
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <h3 className="text-2xl text-white mb-4">{t.outsourcing.services}</h3>
            <Services t={t} />
          </div>
        </section>

        {/* Team */}
        <section
          id="team"
          aria-labelledby="team-title"
          className={`${sectionBase} items-center py-24`}
          style={{ background: "linear-gradient(135deg, #683432 0%, #7a4543 100%)" }}
        >
          <div className="max-w-4xl mx-auto text-center">
            <h2 id="team-title" className="text-4xl mb-6 text-white">{t.team.title}</h2>
            <img
              src={teamPhoto}
              srcSet={`${teamPhotoSmall} 800w, ${teamPhoto} 1600w`}
              sizes="(min-width: 896px) 896px, 100vw"
              alt={t.team.photoAlt}
              width={1600}
              height={1205}
              loading="lazy"
              decoding="async"
              className="w-full h-auto max-h-72 md:max-h-96 object-cover rounded-lg shadow-2xl mb-6"
            />
            <p className="text-base md:text-lg text-purple-100 leading-relaxed">{t.team.text}</p>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          aria-labelledby="contact-title"
          className={`${sectionBase} items-center py-24`}
          style={{ background: "linear-gradient(135deg, #411d33 0%, #522944 100%)" }}
        >
          <div className="max-w-3xl mx-auto text-center flex-1 flex flex-col justify-center">
            <h2 id="contact-title" className="text-4xl mb-4 text-white">{t.contact.title}</h2>
            <p className="text-lg text-purple-200 mb-6 leading-relaxed">
              {t.contact.text}
            </p>
            <a
              href={`mailto:${LINKS.email}`}
              className="inline-block text-xl md:text-2xl text-white hover:text-purple-300 transition-colors duration-300 break-all"
            >
              {LINKS.email}
            </a>
            <div className="mt-8">
              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                LinkedIn
              </a>
            </div>
          </div>

          <footer className="w-full max-w-6xl mx-auto mt-12 flex items-center gap-3 text-left">
            <img src={companyLogoSmall} alt="" width={40} height={40} loading="lazy" decoding="async" className="w-10 h-10 opacity-80" />
            <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Seven Leaf Clover. {t.footer.rights}</p>
          </footer>
        </section>
      </main>
    </div>
  );
}
