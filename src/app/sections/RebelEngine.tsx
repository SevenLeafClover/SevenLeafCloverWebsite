import trailerWebm from "../../assets/rebel-engine-trailer.webm";
import trailerMp4 from "../../assets/rebel-engine-trailer.mp4";
import trailerPoster from "../../assets/rebel-engine-trailer-poster.webp";
import rebelEngineLogo from "../../assets/rebel-engine-logo.webp";
import rebelEngineBackground from "../../assets/rebel-engine-bg.webp";
import LazyVideo from "../components/LazyVideo";
import { SteamIcon, buttonClass, sectionBase } from "../components/ui";
import type { Strings } from "../i18n";
import { LINKS } from "../links";

export default function RebelEngine({ t }: { t: Strings }) {
  return (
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
  );
}
