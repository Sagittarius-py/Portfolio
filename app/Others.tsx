"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Pick = { slug: string; setSlug: (slug: string) => void; open: boolean; setOpen: (open: boolean) => void };

const PickContext = createContext<Pick>(null!);
/** The smaller project being read, and whether its section is on screen. Shared by the list and the star map. */
export const usePick = () => useContext(PickContext);

export function PickProvider({ first, children }: { first: string; children: ReactNode }) {
  const [slug, setSlug] = useState(first);
  const [open, setOpen] = useState(false);
  return <PickContext value={{ slug, setSlug, open, setOpen }}>{children}</PickContext>;
}

type Item = { slug: string; name: string; note: string; about: string; tech: string; year: number; code?: string };
type Props = { title: string; intro: string; code: string; items: Item[] };

export default function Others({ title, intro, code, items }: Props) {
  const { slug, setSlug, setOpen } = usePick();
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    // A line across the middle of the screen: open while the section covers it.
    const watcher = new IntersectionObserver(([entry]) => setOpen(entry.isIntersecting), { rootMargin: "-50% 0px" });
    watcher.observe(root.current!);
    return () => watcher.disconnect();
  }, [setOpen]);

  return (
    <section id="others" className="project others" data-stop ref={root}>
      <div className="panel">
        <h2>{title}</h2>
        <p>{intro}</p>
        <ul className="names">
          {items.map((p) => (
            <li key={p.slug}>
              <button type="button" aria-pressed={p.slug === slug} onClick={() => setSlug(p.slug)}>
                {p.name}
              </button>
            </li>
          ))}
        </ul>
        {/* On a phone the list would cover the map, so CSS swaps it for this. */}
        <select className="names-select" aria-label={title} value={slug} onChange={(e) => setSlug(e.target.value)}>
          {items.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
        {/* All entries share one grid cell, so the panel keeps its height when the choice changes. */}
        <div className="entries" aria-live="polite">
          {items.map((p) => (
            <article key={p.slug} data-picked={p.slug === slug}>
              <h3>{p.name}</h3>
              <small>{p.note}</small>
              <p>{p.about}</p>
              <p className="facts">
                {p.tech}, {p.year}
              </p>
              {p.code && (
                <a className="action" href={p.code}>
                  {code}
                  <span className="sr">: {p.name}</span>
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
