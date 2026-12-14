"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePick } from "./Others";
import { toChart } from "./sky";
import type { Star } from "./stars";

export type Mark = {
  slug: string;
  name: string;
  note: string;
  star: Star;
  side: "left" | "right" | "above" | "below";
  featured: boolean;
};

type Props = { marks: Mark[]; chart: string; earth: string; motion: string; children: ReactNode };

const Scene = dynamic(() => import("./Scene"), { ssr: false });

function hasWebGL() {
  const gl = document.createElement("canvas").getContext("webgl2");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
  return gl !== null;
}

/** Fixed backdrop: the flat chart first, replaced by the 3D scene where the device allows it. */
export default function Backdrop({ marks, chart, earth, motion, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  // "offer": the visitor prefers reduced motion, so 3D waits for their click
  const [mode, setMode] = useState<"flat" | "offer" | "3d">("flat");
  const [drawn, setDrawn] = useState(false);
  const scene = mode === "3d";
  const pick = usePick();

  useEffect(() => {
    if (!hasWebGL()) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setDrawn(false);
      setMode(calm.matches ? "offer" : "3d");
    };
    update();
    calm.addEventListener("change", update);
    return () => calm.removeEventListener("change", update);
  }, []);

  const stop3D = () => {
    setDrawn(false);
    setMode("flat");
  };

  return (
    <div className="sky" ref={root} data-drawn={drawn}>
      {scene && <Scene marks={marks} root={root} onDrawn={() => setDrawn(true)} onLost={stop3D} />}
      {children}
      {/* The scene moves these by hand, so a new key puts them back on the flat chart. */}
      <div className="labels" key={String(scene)} data-open={pick.open}>
        <nav aria-label={chart}>
          {marks.map((p) => {
            const [x, y] = toChart(p.star);
            return (
              <a
                key={p.slug}
                href={p.featured ? `#${p.slug}` : "#others"}
                onClick={p.featured ? undefined : () => pick.setSlug(p.slug)}
                className={`star ${p.side}${p.featured ? " featured" : ""}${p.slug === pick.slug ? " picked" : ""}`}
                style={{ "--x": x.toFixed(4), "--y": y.toFixed(4) } as React.CSSProperties}
              >
                <svg viewBox="0 0 60 60" aria-hidden="true">
                  <path pathLength="1" d="M45 9C31 1 10 7 6 26c-3 18 12 30 28 28 17-3 25-19 19-33C48 10 37 5 25 8" />
                </svg>
                <span>
                  <b>{p.name}</b>
                  <small>{p.note}</small>
                </span>
              </a>
            );
          })}
        </nav>
        <span className="earth" hidden={!drawn}>
          {earth}
        </span>
      </div>
      {mode === "offer" && (
        <button type="button" onClick={() => setMode("3d")}>
          {motion}
        </button>
      )}
    </div>
  );
}
