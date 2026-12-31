"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { nav } from "../data";
import type { Lang } from "../translations";
import { RunningAnimals } from "./RunningAnimals";

type NavItem = { id: string; label: string };

/** Highlight that glides to the current link, or to the one being pointed at. */
function NavLinks({ active, items }: { active: string; items: NavItem[] }) {
  const [hovered, setHovered] = useState("");
  const pillRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const target = hovered || active;

  useEffect(() => {
    const pill = pillRef.current;
    const list = listRef.current;
    if (!pill || !list) return;

    const place = (glide: boolean) => {
      const item = list.children[nav.findIndex(({ id }) => id === target)] as HTMLElement | undefined;
      if (!item) {
        pill.style.opacity = "0";
        return;
      }
      // Appear in place when hidden; only glide from one link to another.
      const jump = !glide || pill.style.opacity !== "1";
      if (jump) pill.style.transition = "opacity 0.3s";
      pill.style.transform = `translateX(${item.offsetLeft}px)`;
      pill.style.width = `${item.offsetWidth}px`;
      pill.style.opacity = "1";
      if (jump) {
        void pill.offsetWidth; // apply the jump before turning the glide back on
        pill.style.transition = "";
      }
    };

    place(true);
    // Link widths change when the web font loads or the window is resized.
    let first = true;
    const observer = new ResizeObserver(() => {
      if (!first) place(false);
      first = false;
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div className="relative hidden md:block">
      <span ref={pillRef} aria-hidden className="nav-pill absolute inset-y-0 left-0 rounded-full bg-white/[0.07] opacity-0" />
      <ul ref={listRef} onPointerLeave={() => setHovered("")} className="relative flex items-center gap-1">
        {items.map(({ id, label }, i) => (
          <li key={id} className="nav-item" style={{ "--i": i } as CSSProperties}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              onPointerEnter={() => setHovered(id)}
              onFocus={() => setHovered(id)}
              onBlur={() => setHovered("")}
              className={`block rounded-full px-3.5 py-1.5 text-sm transition-colors duration-300 ${
                target === id ? "text-ink" : active === id ? "text-accent" : "text-muted"
              }`}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Opens the same section of the page in the other language. */
function LanguageLink({ lang, active }: { lang: Lang; active: string }) {
  const [path, label, other] = lang === "en" ? ["/km", "ខ្មែរ", "km"] : ["/", "English", "en"];
  return (
    <Link
      href={active ? `${path}#${active}` : path}
      lang={other}
      hrefLang={other}
      className="rounded-full border border-line px-3.5 py-1.5 text-sm transition hover:border-accent/50 hover:text-accent"
    >
      {label}
    </Link>
  );
}

export function Nav({
  lang,
  items,
  menuLabels,
}: {
  lang: Lang;
  /** Same sections as `nav` in data.ts, with labels in the page's language. */
  items: NavItem[];
  menuLabels: { open: string; close: string };
}) {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // After a click, the highlight goes straight to that link and ignores sections passed on the way.
    let heading = "";
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.('a[href^="#"]')?.getAttribute("href");
      const id = nav.find((n) => href === `#${n.id}`)?.id;
      if (!id) return;
      heading = id;
      setActive(id);
    };
    // Interrupting the glide by hand puts the highlight back on the section in view.
    const release = () => {
      if (!heading) return;
      heading = "";
      const middle = window.innerHeight * 0.47;
      const current = nav.find(({ id }) => {
        const box = document.getElementById(id)?.getBoundingClientRect();
        return box && box.top <= middle && box.bottom >= middle;
      });
      setActive(current?.id ?? "");
    };
    const manual = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    document.addEventListener("click", onClick);
    manual.forEach((type) => window.addEventListener(type, release, { passive: true }));

    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      if (window.scrollY <= 12 && !heading) setActive(""); // back at the top: no section is current
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting || (heading && heading !== e.target.id)) continue;
          heading = "";
          setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      document.removeEventListener("click", onClick);
      manual.forEach((type) => window.removeEventListener(type, release));
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header
      className={`nav-bar fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "nav-lit border-b border-line/70 bg-bg/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <RunningAnimals />
      <nav className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="group flex items-center gap-2 font-semibold tracking-tight">
          <span className="wave inline-block text-2xl leading-none" role="img" aria-label="Waving hand">
            👋
          </span>
          <span className="hidden sm:inline md:hidden lg:inline">CHORY Chanrady</span>
        </a>

        <NavLinks active={active} items={items} />

        <div className="flex items-center gap-3">
          <LanguageLink lang={lang} active={active} />
          <button
            type="button"
            aria-label={open ? menuLabels.close : menuLabels.open}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-lg border border-line md:hidden"
          >
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-line/70 px-6 py-4 md:hidden">
          {items.map(({ id, label }, i) => (
            <li key={id} className="nav-item" style={{ "--i": i } as CSSProperties}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-lg px-3 py-2.5 ${active === id ? "text-accent" : "text-muted"}`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
