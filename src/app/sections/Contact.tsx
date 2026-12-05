import companyLogoSmall from "../../assets/logo-128.webp";
import { buttonClass, sectionBase } from "../components/ui";
import type { Strings } from "../i18n";
import { LINKS } from "../links";

export default function Contact({ t }: { t: Strings }) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className={`${sectionBase} items-center py-24`}
      style={{ background: "linear-gradient(135deg, #411d33 0%, #522944 100%)" }}
    >
      <div className="max-w-3xl mx-auto text-center flex-1 flex flex-col justify-center">
        <h2 id="contact-title" className="text-4xl mb-4 text-white">
          {t.contact.title}
        </h2>
        <p className="text-lg text-purple-200 mb-6 leading-relaxed">{t.contact.text}</p>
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
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} Seven Leaf Clover. {t.footer.rights}
        </p>
      </footer>
    </section>
  );
}
