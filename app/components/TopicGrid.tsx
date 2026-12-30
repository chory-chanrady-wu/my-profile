"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Topic } from "../data";
import { Icon, type IconName } from "./icons";

// Solid colour tiles for skills that have no brand logo, so they read as boldly as the logos.
const GLYPH_TONES: Partial<Record<IconName, string>> = {
  shield: "from-rose-500 to-orange-400",
  radar: "from-sky-500 to-cyan-400",
  database: "from-amber-500 to-yellow-400",
  api: "from-emerald-500 to-teal-400",
  cart: "from-pink-500 to-fuchsia-500",
  rocket: "from-violet-500 to-indigo-500",
  users: "from-blue-500 to-indigo-500",
  presentation: "from-orange-500 to-amber-400",
  bulb: "from-yellow-400 to-amber-500",
  clock: "from-teal-500 to-cyan-400",
  sparkles: "from-fuchsia-500 to-purple-500",
  kanban: "from-sky-500 to-blue-600",
  cycle: "from-lime-500 to-emerald-500",
  layers: "from-indigo-500 to-violet-500",
};

// Wordmark logos are wide, so they get their own size instead of a 36px square.
const LOGO_SIZE: Record<string, [number, number]> = {
  cisco: [56, 32],
  kaspersky: [88, 20],
  oracle: [76, 10],
};

// Logos that are black in the source files and need inverting on the dark theme.
const DARK_LOGOS = new Set(["github", "express"]);

/** Course topics as logo tiles that pop in one after another when scrolled into view. */
export function TopicGrid({
  topics,
  className = "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6",
}: {
  topics: Topic[];
  /** Grid columns and spacing around the grid. */
  className?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  // Kept in React state (not added to the DOM by hand) so re-renders can't drop it.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <ul ref={ref} className={`topic-grid grid gap-3 ${visible ? "is-visible" : ""} ${className}`}>
      {topics.map((t, i) => {
        const Glyph = t.glyph ? Icon[t.glyph] : null;
        return (
          <li
            key={t.name}
            style={{ "--i": i } as CSSProperties}
            className="topic group flex flex-col items-center gap-3 rounded-xl border border-line bg-white/[0.02] px-3 py-4 text-center transition-colors hover:border-accent/50 hover:bg-accent/[0.06]"
          >
            <span
              className={`topic-icon flex h-10 items-center justify-center ${t.stack ? "flex-col gap-1" : "gap-1.5"}`}
            >
              {t.logos?.map((logo) => {
                const [w, h] = LOGO_SIZE[logo] ?? (t.stack ? [26, 26] : [36, 36]);
                return (
                  <Image
                    key={logo}
                    src={`/icons/${logo}.svg`}
                    alt=""
                    width={w}
                    height={h}
                    unoptimized
                    style={{ width: w, height: h }}
                    className={DARK_LOGOS.has(logo) ? "invert" : undefined}
                  />
                );
              })}
              {Glyph && (
                <span
                  className={`grid size-10 place-items-center rounded-xl bg-gradient-to-br text-white shadow-lg shadow-black/30 ${
                    GLYPH_TONES[t.glyph!] ?? "from-accent to-accent-2"
                  }`}
                >
                  <Glyph width={22} height={22} strokeWidth={2.2} />
                </span>
              )}
            </span>
            <span className="text-xs leading-snug text-muted transition-colors group-hover:text-ink">{t.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
