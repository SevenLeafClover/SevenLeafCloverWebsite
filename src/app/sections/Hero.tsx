import companyLogo from "../../assets/logo-512.webp";
import heroWebm from "../../assets/hero.webm";
import heroMp4 from "../../assets/hero.mp4";
import heroPoster from "../../assets/hero-poster.webp";
import LazyVideo from "../components/LazyVideo";
import LanguageSwitch from "../components/LanguageSwitch";
import { sectionBase } from "../components/ui";
import type { Lang, Strings } from "../i18n";

export default function Hero({ t, lang }: { t: Strings; lang: Lang }) {
  return (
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
      <LanguageSwitch lang={lang} label={t.nav.language} className="hidden md:flex absolute top-6 right-6 z-20" />
      <h1 className="relative z-10 mb-8">
        <img
          src={companyLogo}
          alt="Seven Leaf Clover"
          width={256}
          height={256}
          {...{ fetchpriority: "high" }}
          className="w-48 h-48 md:w-64 md:h-64 drop-shadow-[0_16px_48px_rgba(0,0,0,0.8)]"
        />
      </h1>
      <p className="relative z-10 text-2xl md:text-3xl text-center max-w-2xl text-purple-200 drop-shadow-[0_16px_48px_rgba(0,0,0,0.8)]">
        {t.hero.tagline}
      </p>
      <p className="relative z-10 mt-3 text-base md:text-lg text-center text-purple-100/80">{t.hero.subtitle}</p>
    </section>
  );
}
