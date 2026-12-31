"use client";

import { useEffect, useRef } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Moves the glow inside any `.card` to follow the cursor. Renders nothing. */
export function CardSpotlight() {
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.(".card") as HTMLElement | null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => document.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}

/**
 * Turns on the light that circles each box (styled in globals.css) only while the box is on
 * screen, so dozens of boxes don't animate at once. Renders nothing.
 */
export function BoxLights() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) target.toggleAttribute("data-lit", isIntersecting);
    });
    document.querySelectorAll<HTMLElement>(".card, .topic, .light-box").forEach((box, i) => {
      // Start each light at a different point so neighbours don't move in step.
      box.style.setProperty("--light-delay", `${-((i * 2.3) % 7)}s`);
      observer.observe(box);
    });
    return () => observer.disconnect();
  }, []);
  return null;
}

/** Letters as typed. A Khmer consonant stays with its vowels and subscripts, which can't be shown alone. */
const letters = (text: string) => text.match(/[\u1780-\u17b3](?:\u17d2[\u1780-\u17b3]|[\u17b4-\u17d1\u17d3\u17dd])*|[^]/gu) ?? [];

/** Types out each phrase, pauses, deletes it, then moves to the next. */
export function Typewriter({ phrases }: { phrases: string[] }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || phrases.length < 2) return;

    let phrase = 0;
    let chars = letters(phrases[0]).length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const text = letters(phrases[phrase]);
      chars += deleting ? -1 : 1;
      el.textContent = text.slice(0, chars).join("");

      let delay = deleting ? 35 : 70;
      if (!deleting && chars === text.length) {
        deleting = true;
        delay = 2200;
      } else if (deleting && chars === 0) {
        deleting = false;
        phrase = (phrase + 1) % phrases.length;
        delay = 350;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, 2600);
    return () => clearTimeout(timer);
  }, [phrases]);

  return (
    <>
      <span className="sr-only">{phrases[0]}</span>
      <span aria-hidden>
        <span ref={ref}>{phrases[0]}</span>
        <span className="caret" />
      </span>
    </>
  );
}

/** Counts up from `from` to `to` the first time it scrolls into view. */
export function CountUp({ to, from = 0, duration = 1400 }: { to: number; from?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;

    let raf = 0;
    el.textContent = String(from);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.round(from + (to - from) * eased));
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = String(to);
    };
  }, [to, from, duration]);

  return <span ref={ref}>{to}</span>;
}
