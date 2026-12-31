"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Menu clicks start gently, speed up, then slow down into place.
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);
/** Seconds for a glide of `px`: about 1s to the next section, at most 1.8s across the page. */
const glideTime = (px: number) => Math.min(1.8, 0.9 + Math.abs(px) / 6000);

/** Momentum ("buttery") scrolling for the whole page. Off for reduced-motion users. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.09, // lower = glides longer
      wheelMultiplier: 1,
      stopInertiaOnNavigate: true,
    });

    // Links to a section on this page. Handled here because the browser's own jump would cut in first.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="#"]');
      const target = link && document.getElementById(link.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
      // The CSS scroll-padding-top keeps the section below the header.
      lenis.scrollTo(target, {
        duration: glideTime(target.getBoundingClientRect().top),
        easing: easeInOut,
        onComplete: () => {
          // Keyboard users carry on from the section they jumped to, as with a normal link.
          target.tabIndex = -1;
          target.style.outline = "none";
          target.focus({ preventScroll: true });
        },
      });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  return null;
}
