import banqueteersLogo from "../../assets/banqueteers-logo.webp";
import banqueteersScreenshot from "../../assets/banqueteers-screenshot-1280.webp";
import banqueteersScreenshotSmall from "../../assets/banqueteers-screenshot-640.webp";
import { sectionBase } from "../components/ui";
import type { Strings } from "../i18n";

export default function Banqueteers({ t }: { t: Strings }) {
  return (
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
  );
}
