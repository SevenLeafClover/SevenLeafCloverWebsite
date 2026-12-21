import xrTraceBackground from "../../assets/xrtrace-bg-1920.webp";
import xrTraceBackgroundSmall from "../../assets/xrtrace-bg-960.webp";
import { buttonClass, sectionBase } from "../components/ui";
import type { Strings } from "../i18n";
import { LINKS } from "../links";

export default function XrTrace({ t }: { t: Strings }) {
  return (
    <section
      id="xr-trace"
      aria-label="XR-Trace"
      className={`${sectionBase} py-24 overflow-hidden bg-[#12203a]`}
    >
      {/* A still of Room A from the Demo Trace tour (perspective view of the 360 render). */}
      <div className="absolute inset-0">
        <img
          src={xrTraceBackground}
          srcSet={`${xrTraceBackgroundSmall} 960w, ${xrTraceBackground} 1920w`}
          sizes="100vw"
          alt=""
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 max-w-3xl mx-auto w-full text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">XR-Trace</h2>
        {t.xrTrace.description.split("\n").map((line) => (
          <p key={line} className="text-lg text-sky-100 leading-relaxed mt-3 first:mt-0">
            {line}
          </p>
        ))}
        <div className="mt-8">
          <a href={LINKS.xrTrace} target="_blank" rel="noopener" className={buttonClass}>
            {t.xrTrace.openButton}
          </a>
        </div>
      </div>
    </section>
  );
}
