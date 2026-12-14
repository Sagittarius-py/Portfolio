import Backdrop, { type Mark } from "./Backdrop";
import Chart from "./Chart";
import {
  education,
  experience,
  featured,
  lightYears,
  links,
  others,
  say,
  starNames,
  technologies,
  ui,
  type Lang,
  type Row,
} from "./content";
import Others, { PickProvider } from "./Others";
import { figure } from "./stars";

function Rows({ title, rows, lang }: { title: string; rows: Row[]; lang: Lang }) {
  return (
    <div className="block">
      <h2>{title}</h2>
      <dl>
        {rows.map((row) => (
          <div key={say(row.term, "en")}>
            <dt>{say(row.term, lang)}</dt>
            <dd>
              {row.title && <strong>{say(row.title, lang)}</strong>}
              {say(row.text, lang)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Site({ lang }: { lang: Lang }) {
  const t = ui[lang];
  const note = (star: keyof typeof figure) => `${starNames[star]}, ${lightYears(figure[star][3], lang)}`;
  const marks: Mark[] = [
    ...featured.map((p) => ({
      slug: p.slug,
      name: p.name,
      note: note(p.star),
      star: figure[p.star],
      side: p.side,
      featured: true,
    })),
    ...others.map((p) => ({
      slug: p.slug,
      name: say(p.name, lang),
      note: note(p.star),
      star: figure[p.star],
      // Near the right edge of the chart a label has to open inwards.
      side: figure[p.star][0] < 276 ? ("left" as const) : ("above" as const),
      featured: false,
    })),
  ];

  return (
    <PickProvider first={others[0].slug}>
      <header className="top">
        <nav aria-label={t.mainMenu}>
          <a href={`#${featured[0].slug}`}>{t.projects}</a>
          <a href="#experience">{t.experience}</a>
          <a href="#contact">{t.contactLink}</a>
          {lang === "en" ? (
            <a href="pl/" lang="pl" hrefLang="pl">
              Polski
            </a>
          ) : (
            <a href="../" lang="en" hrefLang="en">
              English
            </a>
          )}
        </nav>
      </header>

      <Backdrop marks={marks} chart={t.chart} earth={t.earth} motion={t.motion}>
        <Chart />
      </Backdrop>

      <main>
        <section className="hero" data-stop>
          <div className="panel">
            <h1>Filip Sieniawski</h1>
            <p className="lead">{t.lead}</p>
            <p>{t.intro}</p>
          </div>
        </section>

        {featured.map((p) => (
          <section key={p.slug} id={p.slug} className="project" data-stop>
            <article className="panel">
              <h2>{p.name}</h2>
              <p className="lead">{p.problem[lang]}</p>
              <p>{p.solution[lang]}</p>
              <ul className="stack" aria-label={t.builtWith}>
                {p.tech.map((name) => (
                  <li key={name}>{name}</li>
                ))}
              </ul>
              <a className="action" href={p.code}>
                {t.code}
                <span className="sr">: {p.name}</span>
              </a>
            </article>
          </section>
        ))}

        <Others
          title={t.others}
          intro={t.othersIntro}
          code={t.code}
          items={others.map((p) => ({
            slug: p.slug,
            name: say(p.name, lang),
            note: note(p.star),
            about: p.about[lang],
            tech: p.tech,
            year: p.year,
            code: p.code,
          }))}
        />

        <div className="sheet">
          <section id="experience">
            <Rows title={t.experience} rows={experience} lang={lang} />
          </section>
          <Rows title={t.education} rows={education} lang={lang} />
          <Rows title={t.technologies} rows={technologies} lang={lang} />
        </div>

        <section id="contact" className="contact" data-stop>
          <div className="panel">
            <h2>{t.contact}</h2>
            <p className="lead">
              <a href={`mailto:${links.email}`}>{links.email}</a>
            </p>
            <p className="elsewhere">
              <a href={links.github}>GitHub</a>
              <a href={links.linkedin}>LinkedIn</a>
            </p>
            <footer>
              {t.starData} <a href="https://github.com/astronexus/HYG-Database">HYG Database</a>, CC BY-SA 4.0.{" "}
              {t.figureLines} <a href="https://stellarium.org">Stellarium</a>.
            </footer>
          </div>
        </section>
      </main>
    </PickProvider>
  );
}
