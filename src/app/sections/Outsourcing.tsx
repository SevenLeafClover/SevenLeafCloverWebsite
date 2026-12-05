import { useState } from "react";
import montraluzLogo from "../../assets/client-montraluz.webp";
import powerUpLogo from "../../assets/client-powerup.webp";
import ephemeraLogo from "../../assets/client-ephemera.webp";
import { focusRing, sectionBase } from "../components/ui";
import type { Strings } from "../i18n";
import { LINKS } from "../links";

// TODO: review the service list and details (in i18n.ts) with the team.
const services = [
  { id: "fullDev", icon: "🎮" },
  { id: "design", icon: "🧩" },
  { id: "engines", icon: "🛠️" },
  { id: "art", icon: "🎨" },
  { id: "web", icon: "🌐" },
] as const;

type ServiceId = (typeof services)[number]["id"];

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

/** Large cards; clicking one expands its detail in place. */
function Services({ t }: { t: Strings }) {
  const [openId, setOpenId] = useState<ServiceId | null>(null);
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 items-start">
      {services.map((s) => {
        const text = t.outsourcing.serviceItems[s.id];
        const isOpen = s.id === openId;
        const detailId = `service-${s.id}`;
        return (
          <li
            key={s.id}
            className={`rounded-xl shadow-lg transition-colors duration-200 ${
              isOpen ? "bg-white/20 ring-1 ring-white/50" : "bg-white/10 hover:bg-white/15"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : s.id)}
              aria-expanded={isOpen}
              aria-controls={detailId}
              className={`w-full flex items-center gap-4 p-6 text-left cursor-pointer rounded-xl ${focusRing}`}
            >
              <span className="text-4xl" aria-hidden="true">{s.icon}</span>
              <span className="flex-1 text-xl text-white leading-snug">{text.title}</span>
              <span
                className={`text-2xl text-white/70 transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div id={detailId} hidden={!isOpen} className="px-6 pb-6 -mt-2">
              <p className="text-purple-100 leading-relaxed">{text.detail}</p>
              {text.tags && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {text.tags.map((tag) => (
                    <li key={tag} className="text-sm text-white bg-white/15 rounded-full px-3 py-1">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Compact client cards: logo and name link to the client's site. */
function Clients({ t }: { t: Strings }) {
  return (
    <ul className="grid sm:grid-cols-3 gap-3">
      {clients.map((c) => (
        <li key={c.name} className="bg-white/5 border border-white/10 p-4 rounded-lg flex flex-col">
          <a
            href={c.site}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.outsourcing.website(c.name)}
            className={`h-14 mb-3 flex items-center justify-center rounded opacity-85 hover:opacity-100 transition-opacity ${focusRing}`}
          >
            <img
              src={c.logo.src}
              alt=""
              width={c.logo.width}
              height={c.logo.height}
              loading="lazy"
              decoding="async"
              className="max-h-14 max-w-[75%] w-auto h-auto object-contain"
            />
          </a>
          <h4 className="text-base text-white">
            <a
              href={c.site}
              target="_blank"
              rel="noopener noreferrer"
              className={`hover:underline underline-offset-4 rounded ${focusRing}`}
            >
              {c.name}
            </a>
          </h4>
          <p className="text-sm text-purple-200 leading-snug flex-1">{t.outsourcing.work[c.key]}</p>
          {c.link && (
            <a
              href={c.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-2 self-start text-xs text-white underline underline-offset-4 decoration-white/40 hover:decoration-white rounded ${focusRing}`}
            >
              {c.link.label} →
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function Outsourcing({ t }: { t: Strings }) {
  return (
    <section
      id="outsourcing"
      aria-labelledby="outsourcing-title"
      className={`${sectionBase} py-24`}
      style={{ background: "linear-gradient(135deg, #24104a 0%, #33195f 100%)" }}
    >
      <div className="max-w-6xl mx-auto w-full">
        <h2 id="outsourcing-title" className="text-4xl text-white text-center mb-3">
          {t.outsourcing.title}
        </h2>
        <p className="text-lg text-purple-200 text-center max-w-2xl mx-auto mb-10">{t.outsourcing.intro}</p>

        <h3 className="text-2xl text-white mb-4">{t.outsourcing.services}</h3>
        <Services t={t} />

        <h3 className="text-xl text-white mt-12 mb-3">{t.outsourcing.clients}</h3>
        <Clients t={t} />
      </div>
    </section>
  );
}
