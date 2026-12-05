import teamPhoto from "../../assets/team-1600.webp";
import teamPhotoSmall from "../../assets/team-800.webp";
import { sectionBase } from "../components/ui";
import type { Strings } from "../i18n";

export default function Team({ t }: { t: Strings }) {
  return (
    <section
      id="team"
      aria-labelledby="team-title"
      className={`${sectionBase} items-center py-24`}
      style={{ background: "linear-gradient(135deg, #683432 0%, #7a4543 100%)" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 id="team-title" className="text-4xl mb-6 text-white">
          {t.team.title}
        </h2>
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
  );
}
