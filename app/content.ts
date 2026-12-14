import { figure } from "./stars.ts";

export type Lang = "en" | "pl";
type Both = Record<Lang, string>;
type StarKey = keyof typeof figure;

const repo = (name: string) => `https://github.com/Sagittarius-py/${name}`;

export const starNames: Record<StarKey, string> = {
  three: "3 Sagittarii",
  alnasl: "Alnasl",
  polis: "Polis",
  eta: "Eta Sagittarii",
  kausMedia: "Kaus Media",
  kausAustralis: "Kaus Australis",
  kausBorealis: "Kaus Borealis",
  phi: "Phi Sagittarii",
  nunki: "Nunki",
  xi2: "Xi-2 Sagittarii",
  ascella: "Ascella",
  omicron: "Omicron Sagittarii",
  tau: "Tau Sagittarii",
  albaldah: "Albaldah",
  fortyThree: "43 Sagittarii",
  rho1: "Rho-1 Sagittarii",
  arkab: "Arkab Posterior",
  rukbat: "Rukbat",
  fiftyOne: "51 Sagittarii",
  iota: "Iota Sagittarii",
  theta1: "Theta-1 Sagittarii",
  sixtyTwo: "62 Sagittarii",
};

type Featured = {
  slug: string;
  name: string;
  star: StarKey;
  side: "left" | "right" | "below";
  problem: Both;
  solution: Both;
  tech: string[];
  code: string;
};

/** Projects with a section and a camera stop of their own. */
export const featured: Featured[] = [
  {
    slug: "allegro-profit-analyzer",
    name: "Allegro Profit Analyzer",
    star: "kausAustralis",
    side: "left",
    problem: {
      en: "Sales and cost analysis for sellers on Allegro, the Polish online marketplace.",
      pl: "Analiza sprzedaży i kosztów dla sprzedawców na platformie Allegro.",
    },
    solution: {
      en: "A desktop application that imports order and billing reports, assigns fees to individual orders and presents revenue, costs and trends. Report types are detected automatically, duplicate imports are rejected, and all data is stored locally.",
      pl: "Aplikacja desktopowa, która importuje raporty zamówień i rozliczeń, przypisuje opłaty do poszczególnych zamówień oraz prezentuje przychody, koszty i trendy. Automatycznie rozpoznaje typ raportu, odrzuca powtórzone importy i przechowuje wszystkie dane lokalnie.",
    },
    tech: ["Electron", "React", "TypeScript", "SQLite", "Vitest"],
    code: repo("Analizer-Allegro"),
  },
  {
    slug: "tagforge",
    name: "TagForge",
    star: "nunki",
    side: "left",
    problem: {
      en: "Prompt preparation tools for image generation models in ComfyUI.",
      pl: "Narzędzia do przygotowywania promptów dla modeli generujących obrazy w ComfyUI.",
    },
    solution: {
      en: "An extension that converts tags between the formats used by different models, provides autocomplete in every text field and flags unrecognized tags. It requires no additional Python packages.",
      pl: "Rozszerzenie, które konwertuje tagi między formatami różnych modeli, zapewnia autouzupełnianie w każdym polu tekstowym i oznacza nierozpoznane tagi. Nie wymaga dodatkowych pakietów Pythona.",
    },
    tech: ["Python", "JavaScript", "ComfyUI"],
    code: repo("comfyui-tagforge"),
  },
  {
    slug: "manga-reader",
    name: "Manga Reader",
    star: "kausBorealis",
    side: "right",
    problem: {
      en: "A mobile application for browsing and reading manga on Android.",
      pl: "Aplikacja mobilna do przeglądania i czytania mangi na Androidzie.",
    },
    solution: {
      en: "The application uses the public MangaDex API to search the catalogue and display chapters. Favorite titles are stored on the device.",
      pl: "Aplikacja korzysta z publicznego API MangaDex do przeszukiwania katalogu i wyświetlania rozdziałów. Ulubione tytuły są zapisywane na urządzeniu.",
    },
    tech: ["React Native", "Expo", "MangaDex API"],
    code: repo("Manga_Reader_3.0"),
  },
  {
    slug: "kanjiapp",
    name: "KanjiApp",
    star: "alnasl",
    side: "below",
    problem: {
      en: "A desktop application that supports regular kanji study.",
      pl: "Aplikacja desktopowa wspierająca systematyczną naukę kanji.",
    },
    solution: {
      en: "It runs in the system tray and displays a Jōyō kanji every ten minutes, together with its readings, meaning and JLPT level. Previously displayed characters are available in the history view.",
      pl: "Działa w zasobniku systemowym i co dziesięć minut wyświetla znak z listy jōyō wraz z czytaniami, znaczeniem i poziomem JLPT. Wcześniej wyświetlone znaki są dostępne w historii.",
    },
    tech: ["Electron", "JavaScript", "kanjiapi.dev"],
    code: repo("KanjiApp-electron"),
  },
  {
    slug: "neutron-0",
    name: "Neutron-0",
    star: "ascella",
    side: "left",
    problem: {
      en: "A management system for electrical inspection records.",
      pl: "System zarządzania dokumentacją pomiarów elektrycznych.",
    },
    solution: {
      en: "A web application for creating and storing acceptance, periodic and post-renovation inspection protocols. It also manages clients, sites and measuring instruments, and records the dates of upcoming inspections.",
      pl: "Aplikacja webowa do tworzenia i przechowywania protokołów z badań odbiorczych, okresowych i poremontowych. Obsługuje również zleceniodawców, obiekty i mierniki oraz zapisuje terminy kolejnych badań.",
    },
    tech: ["PHP", "Laravel", "MySQL", "Tailwind CSS"],
    code: repo("Neutron-0"),
  },
];

type Other = {
  slug: string;
  name: Both | string;
  star: StarKey;
  year: number;
  about: Both;
  tech: string;
  code?: string;
};

/** Every other public repository, one per remaining star. */
export const others: Other[] = [
  {
    slug: "mediaflow",
    name: "MediaFlow",
    star: "albaldah",
    year: 2025,
    about: {
      en: "Desktop application for browsing media folders and organizing files with custom tags.",
      pl: "Aplikacja desktopowa do przeglądania folderów z multimediami i porządkowania plików za pomocą własnych tagów.",
    },
    tech: "Electron, JavaScript",
    code: repo("Media-Explorer"),
  },
  {
    slug: "sagittarius-shop",
    name: "Sagittarius Shop",
    star: "kausMedia",
    year: 2024,
    about: {
      en: "Online jewelry store with a shopping cart, order history and an administration panel.",
      pl: "Sklep internetowy z biżuterią, obejmujący koszyk, historię zamówień i panel administracyjny.",
    },
    tech: "React, TypeScript, Express, MongoDB",
    code: repo("Sagittarius-Shop-React.ts-Express"),
  },
  {
    slug: "investment-app",
    name: { en: "Investment Register", pl: "Aplikacja Inwestycyjna" },
    star: "tau",
    year: 2024,
    about: {
      en: "Investment records system covering contracts, annexes, invoices, guarantees and funds.",
      pl: "System ewidencji inwestycji obejmujący umowy, aneksy, faktury, gwarancje i fundusze.",
    },
    tech: "PHP, MySQL",
    code: repo("Aplikacja-Inwestycyjna"),
  },
  {
    slug: "quiz",
    name: "Quiz",
    star: "phi",
    year: 2024,
    about: {
      en: "Online testing platform with separate teacher and student views.",
      pl: "Platforma do testów online z oddzielnymi widokami nauczyciela i ucznia.",
    },
    tech: "PHP, Laravel",
    code: repo("quiz"),
  },
  {
    slug: "previous-portfolio",
    name: { en: "Previous portfolio", pl: "Poprzednie portfolio" },
    star: "rukbat",
    year: 2024,
    about: { en: "Previous version of this website.", pl: "Poprzednia wersja tej strony." },
    tech: "React, Tailwind CSS",
    // This repository, as it was before the current site replaced the old one
    code: repo("Portfolio/tree/75368f03e833d45f5496823199d412c7a94c5f35"),
  },
  {
    slug: "mobile-programming",
    name: { en: "Mobile Programming", pl: "Programowanie mobilne" },
    star: "three",
    year: 2024,
    about: {
      en: "Android coursework, including a calculator and a voting system.",
      pl: "Projekty na Androida zrealizowane w ramach studiów, w tym kalkulator i system głosowania.",
    },
    tech: "Java, Android",
    code: repo("Mobile-Programming"),
  },
  {
    slug: "web-labs",
    name: { en: "Web Technologies Labs", pl: "Nowoczesne Technologie Web" },
    star: "fortyThree",
    year: 2024,
    about: {
      en: "Web development coursework, including a student records system.",
      pl: "Projekty webowe zrealizowane w ramach studiów, w tym system obsługi dziekanatu.",
    },
    tech: "PHP, JavaScript",
    code: repo("Nowoczesne-Technologie-Web---Laboratoria"),
  },
  {
    slug: "checkers",
    name: { en: "Checkers", pl: "Warcaby" },
    star: "rho1",
    year: 2023,
    about: {
      en: "Checkers game for Android, developed as a university project.",
      pl: "Gra w warcaby na Androida, zrealizowana jako projekt na studiach.",
    },
    tech: "Java, Android",
    code: repo("Checkers_Android5.1_Java"),
  },
  {
    slug: "social-blog",
    name: "Social Blog",
    star: "eta",
    year: 2023,
    about: {
      en: "Social media application with photo posts, comments, user profiles and chat.",
      pl: "Aplikacja społecznościowa z publikowaniem zdjęć, komentarzami, profilami użytkowników i czatem.",
    },
    tech: "React, Express, MySQL",
    code: repo("Social-blog-React-Express"),
  },
  {
    // No link: the repository still holds a .env.local with database credentials.
    slug: "sagitt-store",
    name: "Sagitt-store",
    star: "omicron",
    year: 2023,
    about: {
      en: "Online store with a product catalogue and a shopping cart.",
      pl: "Sklep internetowy z katalogiem produktów i koszykiem.",
    },
    tech: "Next.js, TypeScript, MongoDB",
  },
  {
    slug: "hangman",
    name: { en: "Hangman", pl: "Wisielec" },
    star: "iota",
    year: 2023,
    about: {
      en: "Browser-based word game with Polish words and proverbs.",
      pl: "Przeglądarkowa gra słowna oparta na polskich słowach i przysłowiach.",
    },
    tech: "Node.js, Express, Handlebars",
    code: repo("Wisielec"),
  },
  {
    slug: "database-app",
    name: "Database App",
    star: "arkab",
    year: 2023,
    about: {
      en: "Desktop application for managing records, with filtering and file storage.",
      pl: "Aplikacja desktopowa do zarządzania rekordami, z filtrowaniem i zapisem do pliku.",
    },
    tech: "Electron, JavaScript",
    code: repo("Electron_Database_App"),
  },
  {
    slug: "culinary-website",
    name: { en: "Culinary Website", pl: "Strona kulinarna" },
    star: "theta1",
    year: 2022,
    about: {
      en: "Recipe browser based on the TheMealDB API.",
      pl: "Przeglądarka przepisów kulinarnych korzystająca z API TheMealDB.",
    },
    tech: "React, Sass",
    code: repo("Culinary-website"),
  },
  {
    slug: "blog",
    name: "Blog",
    star: "sixtyTwo",
    year: 2022,
    about: {
      en: "Blogging platform with user accounts, post drafts and image uploads.",
      pl: "Platforma blogowa z kontami użytkowników, szkicami wpisów i obsługą zdjęć.",
    },
    tech: "Python, Django",
    code: repo("Blog-v0.003"),
  },
  {
    slug: "fatbike-slask",
    name: "Fatbike Śląsk",
    star: "xi2",
    year: 2022,
    about: {
      en: "Commercial landing page with a contact form and newsletter sign-up.",
      pl: "Komercyjna strona typu landing page z formularzem kontaktowym i zapisem do newslettera.",
    },
    tech: "HTML, CSS, PHP",
    code: repo("Landing-page-work"),
  },
  {
    slug: "portfolio-2022",
    name: { en: "Portfolio, 2022", pl: "Portfolio z 2022" },
    star: "fiftyOne",
    year: 2022,
    about: {
      en: "Earlier portfolio website with animated sections.",
      pl: "Wcześniejsza wersja portfolio z animowanymi sekcjami.",
    },
    tech: "React, Material UI, Framer Motion",
    code: repo("Prtfolio_React"),
  },
  {
    slug: "portfolio-2021",
    name: { en: "Portfolio, 2021", pl: "Portfolio z 2021" },
    star: "polis",
    year: 2021,
    about: {
      en: "Portfolio website built while learning React.",
      pl: "Strona portfolio, zbudowana w ramach nauki Reacta.",
    },
    tech: "React, Sass",
    code: repo("Portfolio-Three"),
  },
];

const en = {
  title: "Filip Sieniawski, web developer",
  description: "Web developer based in Nysa, Poland. Portfolio of web, desktop and mobile applications.",
  mainMenu: "Main",
  projects: "Projects",
  experience: "Experience",
  education: "Education",
  technologies: "Technologies",
  contactLink: "Contact",
  lead: "Web developer based in Nysa, Poland. I design and build web, desktop and mobile applications.",
  intro:
    "Each of the 22 stars in the figure of Sagittarius represents one of my public projects. Star positions and distances are based on astronomical data. Scroll to view the constellation in three dimensions.",
  chart: "Projects on the star chart",
  earth: "Earth",
  motion: "Enable 3D animation",
  builtWith: "Technologies used",
  code: "View source code",
  others: "Other projects",
  othersIntro: "Additional commercial, personal and academic projects. Select a project from the list or a star on the map.",
  contact: "Contact",
  starData: "Star data:",
  figureLines: "Constellation figure:",
};

const pl: typeof en = {
  title: "Filip Sieniawski, programista webowy",
  description: "Programista webowy z Nysy. Portfolio aplikacji webowych, desktopowych i mobilnych.",
  mainMenu: "Menu główne",
  projects: "Projekty",
  experience: "Doświadczenie",
  education: "Wykształcenie",
  technologies: "Technologie",
  contactLink: "Kontakt",
  lead: "Programista webowy z Nysy. Projektuję i tworzę aplikacje webowe, desktopowe i mobilne.",
  intro:
    "Każda z 22 gwiazd tworzących figurę Strzelca odpowiada jednemu z moich publicznych projektów. Położenie i odległości gwiazd oparto na danych astronomicznych. Przewiń stronę, aby zobaczyć konstelację w trzech wymiarach.",
  chart: "Projekty na mapie nieba",
  earth: "Ziemia",
  motion: "Włącz animację 3D",
  builtWith: "Wykorzystane technologie",
  code: "Zobacz kod źródłowy",
  others: "Pozostałe projekty",
  othersIntro: "Dodatkowe projekty komercyjne, własne i akademickie. Wybierz projekt z listy lub gwiazdę na mapie.",
  contact: "Kontakt",
  starData: "Dane gwiazd:",
  figureLines: "Figura gwiazdozbioru:",
};

export const ui = { en, pl };

export type Row = { term: Both | string; title?: Both | string; text: Both | string };

export const experience: Row[] = [
  {
    term: { en: "2024 – present", pl: "2024 – obecnie" },
    title: { en: "Głuchołazy City Hall", pl: "Urząd Miejski w Głuchołazach" },
    text: {
      en: "IT Systems and User Support Specialist",
      pl: "Specjalista ds. systemów IT i wsparcia użytkowników",
    },
  },
  {
    term: "2022",
    title: "PP Malta Group",
    text: { en: "Junior Web Development Specialist", pl: "Młodszy specjalista ds. tworzenia stron internetowych" },
  },
  {
    term: "2018",
    title: "Wakmet",
    text: { en: "Junior Plant System Management Technician", pl: "Młodszy technik ds. systemów zakładowych" },
  },
];

export const education: Row[] = [
  {
    term: { en: "2021 – 2025", pl: "2021 – 2025" },
    title: { en: "University of Applied Sciences in Nysa", pl: "Państwowa Akademia Nauk Stosowanych w Nysie" },
    text: {
      en: "Bachelor of Engineering in Computer Science, specialization in Web Systems",
      pl: "Inżynier informatyki, specjalność: systemy webowe",
    },
  },
  {
    term: { en: "2017 – 2021", pl: "2017 – 2021" },
    title: {
      en: "Complex of Schools and Educational Institutions in Nysa",
      pl: "Zespół Szkół i Placówek Oświatowych w Nysie",
    },
    text: { en: "IT Technician", pl: "Technik informatyk" },
  },
];

export const technologies: Row[] = [
  { term: { en: "Front-end", pl: "Front-end" }, text: "TypeScript, JavaScript, React, Next.js, HTML, CSS" },
  { term: { en: "Back-end", pl: "Back-end" }, text: "Node.js, Express, PHP, Laravel, Python" },
  { term: { en: "Desktop and mobile", pl: "Aplikacje desktopowe i mobilne" }, text: "Electron, React Native, Java" },
  { term: { en: "Databases", pl: "Bazy danych" }, text: "SQLite, MySQL, MariaDB, MongoDB" },
];

export const links = {
  email: "filip.sieniawski3@gmail.com",
  github: "https://github.com/Sagittarius-py",
  linkedin: "https://www.linkedin.com/in/filip-sieniawski3/",
};

export const say = (text: Both | string, lang: Lang) => (typeof text === "string" ? text : text[lang]);

/** "228 light-years", "228 lat świetlnych", "182 lata świetlne" */
export function lightYears(n: number, lang: Lang): string {
  if (lang === "en") return `${n.toLocaleString("en")} light-years`;
  return `${n} ${new Intl.PluralRules("pl").select(n) === "few" ? "lata świetlne" : "lat świetlnych"}`;
}
