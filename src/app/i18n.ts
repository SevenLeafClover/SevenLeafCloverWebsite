export type Lang = "en" | "es";

export const LANGS: Lang[] = ["en", "es"];

type ServiceText = { title: string; detail: string; tags?: string[] };

export type Strings = {
  meta: { title: string; description: string };
  nav: {
    sections: string;
    home: string;
    team: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
    homeLink: string;
    language: string;
  };
  hero: { tagline: string; subtitle: string };
  rebelEngine: { description: string; status: string; steamButton: string; trailerLabel: string };
  banqueteers: { description: string; status: string; screenshotAlt: string };
  xrTrace: { description: string; openButton: string };
  outsourcing: {
    title: string;
    intro: string;
    clients: string;
    services: string;
    website: (name: string) => string;
    work: { montraluz: string; powerUp: string; ephemera: string };
    serviceItems: Record<"fullDev" | "design" | "engines" | "art" | "web", ServiceText>;
  };
  team: { title: string; photoAlt: string; text: string };
  contact: { title: string; text: string };
  footer: { rights: string };
};

export const strings: Record<Lang, Strings> = {
  en: {
    meta: {
      title: "Seven Leaf Clover — Indie Game Studio | Rebel Engine, Banqueteers",
      description:
        "Seven Leaf Clover is an independent game studio from Argentina creating playable memories. Makers of Rebel Engine and Banqueteers, and outsourcing partner for game development and art.",
    },
    nav: {
      sections: "Sections",
      home: "Home",
      team: "Team",
      contact: "Contact",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      homeLink: "Seven Leaf Clover — home",
      language: "Language",
    },
    hero: {
      tagline: "Creating Playable Memories",
      subtitle: "Independent game studio from Argentina",
    },
    rebelEngine: {
      description:
        "Rebel Engine mixes the stylish combat of a hack 'n' slash with the speed and gunplay of a '90s FPS. Combine gunshots with melee attacks to create devastating combos, lead the rebellion against the Concrete megacorporation and liberate all of robot-kind!",
      status: "Out now on Steam · Published by Wandering Wizard",
      steamButton: "Get it on Steam",
      trailerLabel: "Rebel Engine gameplay trailer",
    },
    banqueteers: {
      description:
        "An action-packed adventure game featuring vibrant characters and immersive gameplay. Join the Banqueteers on an epic journey filled with challenges and excitement.",
      status: "In development",
      screenshotAlt: "Banqueteers gameplay screenshot",
    },
    xrTrace: {
      description:
        "XR-Trace is a system for interactive virtual tours.\nIt lets users move through an environment seamlessly, look around and interact with points of interest, moving between the different activities of the tour accompanied by a guide.\nAn experience that runs right in the browser or on mobile at the highest quality and visual fidelity.\nDemo Trace is a test tour of the system.",
      openButton: "Open Demo Trace",
    },
    outsourcing: {
      title: "Outsourcing",
      intro: "We also make games and game content for other teams and brands.",
      clients: "Clients",
      services: "Services",
      website: (name) => `${name} website`,
      work: {
        montraluz: "The creators of Dreamcore. We're working with them on an unannounced project.",
        powerUp: "We developed Power Up Survivors, their mobile game.",
        ephemera: "Character work for Kernel Hearts.",
      },
      serviceItems: {
        fullDev: {
          title: "Full Game Development",
          detail:
            "We take a game from first idea to release: pre-production, production, polish and launch on PC, mobile or the browser. One team covering design, code, art and QA.",
        },
        design: {
          title: "Game Design & Prototyping",
          detail:
            "Core loops, combat and progression systems, level design and balancing. We build quick playable prototypes so you can validate an idea before committing to it.",
        },
        engines: {
          title: "Unity & Unreal Development",
          detail:
            "Gameplay programming, custom tools, UI, performance optimization and porting in Unity and Unreal Engine. We can join your existing project or start one from scratch.",
        },
        art: {
          title: "Full Art Pipeline",
          detail:
            "From the first sketch to the final effect in game, for both characters and environments.",
          tags: ["Concept art", "UI", "Modeling", "Texturing", "Rigging", "Animation", "VFX"],
        },
        web: {
          title: "Web & Promotional Games",
          detail:
            "Lightweight games for brands, artists, events and campaigns, playable in the browser or on mobile, like Power Up Survivors for Power Up Orchestra.",
        },
      },
    },
    team: {
      title: "Our Team",
      photoAlt: "The Seven Leaf Clover team",
      text: "We're a passionate team of developers, artists, and designers dedicated to creating exceptional gaming experiences. Our diverse backgrounds and shared love for games drive us to push creative boundaries.",
    },
    contact: {
      title: "Get In Touch",
      text: "Have a project in mind or want to learn more about our work? We'd love to hear from you.",
    },
    footer: { rights: "All rights reserved." },
  },

  es: {
    meta: {
      title: "Seven Leaf Clover — Estudio indie de videojuegos | Rebel Engine, Banqueteers",
      description:
        "Seven Leaf Clover es un estudio independiente de videojuegos de Argentina que crea recuerdos jugables. Creadores de Rebel Engine y Banqueteers, y socios de outsourcing en desarrollo y arte de juegos.",
    },
    nav: {
      sections: "Secciones",
      home: "Inicio",
      team: "Equipo",
      contact: "Contacto",
      openMenu: "Abrir menú",
      closeMenu: "Cerrar menú",
      homeLink: "Seven Leaf Clover — inicio",
      language: "Idioma",
    },
    hero: {
      tagline: "Creamos recuerdos jugables",
      subtitle: "Estudio independiente de videojuegos de Argentina",
    },
    rebelEngine: {
      description:
        "Rebel Engine combina el combate con estilo de un hack 'n' slash con la velocidad y los tiroteos de un FPS de los 90. Combiná disparos con ataques cuerpo a cuerpo para armar combos devastadores, liderá la rebelión contra la megacorporación Concrete y liberá a todos los robots.",
      status: "Ya disponible en Steam · Publicado por Wandering Wizard",
      steamButton: "Conseguilo en Steam",
      trailerLabel: "Tráiler de gameplay de Rebel Engine",
    },
    banqueteers: {
      description:
        "Un juego de aventura lleno de acción, con personajes vibrantes y una jugabilidad inmersiva. Acompañá a los Banqueteers en un viaje épico lleno de desafíos y emoción.",
      status: "En desarrollo",
      screenshotAlt: "Captura de pantalla de Banqueteers",
    },
    xrTrace: {
      description:
        "XR-Trace es un sistema de recorridos virtuales interactivos.\nPermite a los usuarios recorrer un entorno de forma fluida, mirar alrededor e interactuar en puntos de interés moviéndose entre las distintas actividades del recorrido acompañado por un guía.\nUna experiencia directo en el navegador o en celular corriendo a la máxima calidad y fidelidad visual.\nDemo Trace es un recorrido de prueba del sistema.",
      openButton: "Abrir Demo Trace",
    },
    outsourcing: {
      title: "Outsourcing",
      intro: "También creamos juegos y contenido para otros equipos y marcas.",
      clients: "Clientes",
      services: "Servicios",
      website: (name) => `Sitio web de ${name}`,
      work: {
        montraluz: "Los creadores de Dreamcore. Estamos trabajando con ellos en un proyecto todavía no anunciado.",
        powerUp: "Desarrollamos Power Up Survivors, su juego para celulares.",
        ephemera: "Trabajo de personajes para Kernel Hearts.",
      },
      serviceItems: {
        fullDev: {
          title: "Desarrollo integral de juegos",
          detail:
            "Llevamos un juego desde la primera idea hasta el lanzamiento: preproducción, producción, pulido y salida en PC, celulares o navegador. Un solo equipo que cubre diseño, programación, arte y QA.",
        },
        design: {
          title: "Diseño de juego y prototipos",
          detail:
            "Loops principales, sistemas de combate y progresión, diseño de niveles y balance. Armamos prototipos jugables rápidos para validar una idea antes de comprometerse con ella.",
        },
        engines: {
          title: "Desarrollo en Unity y Unreal",
          detail:
            "Programación de gameplay, herramientas a medida, UI, optimización de rendimiento y ports en Unity y Unreal Engine. Podemos sumarnos a tu proyecto o arrancar uno desde cero.",
        },
        art: {
          title: "Pipeline de arte completo",
          detail:
            "Desde el primer boceto hasta el efecto final en el juego, tanto para personajes como para escenarios.",
          tags: ["Concept art", "UI", "Modelado", "Texturizado", "Rigging", "Animación", "VFX"],
        },
        web: {
          title: "Juegos web y promocionales",
          detail:
            "Juegos livianos para marcas, artistas, eventos y campañas, jugables en el navegador o en el celular, como Power Up Survivors para Power Up Orchestra.",
        },
      },
    },
    team: {
      title: "Nuestro equipo",
      photoAlt: "El equipo de Seven Leaf Clover",
      text: "Somos un equipo apasionado de desarrolladores, artistas y diseñadores dedicados a crear experiencias de juego excepcionales. Nuestras distintas trayectorias y el amor compartido por los videojuegos nos impulsan a empujar los límites creativos.",
    },
    contact: {
      title: "Hablemos",
      text: "¿Tenés un proyecto en mente o querés conocer más sobre nuestro trabajo? Nos encantaría escucharte.",
    },
    footer: { rights: "Todos los derechos reservados." },
  },
};

/** Each language lives at its own URL: English at "/", Spanish at "/es/". */
export const LANG_PATH: Record<Lang, string> = { en: "/", es: "/es/" };

export const LOCALE: Record<Lang, string> = { en: "en_US", es: "es_AR" };

const STORAGE_KEY = "lang";

function isLang(value: string | null): value is Lang {
  return value === "en" || value === "es";
}

export function langFromPath(pathname: string): Lang {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

export function savedLang(): Lang | null {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return isLang(saved) ? saved : null;
  } catch {
    return null; // storage unavailable (private mode)
  }
}

export function saveLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore
  }
}

/**
 * Where a visitor should be sent before the page renders, or null to stay.
 * - ?lang=es|en (old shared links) goes to that language's page.
 * - On the English home page, a visitor who chose Spanish before, or whose
 *   browser is in Spanish and never chose, goes to /es/.
 * A visitor who opens /es/ directly always stays there.
 */
export function langRedirect(location: Location): string | null {
  const param = new URLSearchParams(location.search).get("lang");
  if (isLang(param)) return LANG_PATH[param] + location.hash;

  if (langFromPath(location.pathname) !== "en") return null;
  const preferred = savedLang() ?? (navigator.language.toLowerCase().startsWith("es") ? "es" : "en");
  return preferred === "es" ? LANG_PATH.es + location.hash : null;
}
