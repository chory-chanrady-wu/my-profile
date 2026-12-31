"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { profile, welcome } from "../data";

const SEEN_KEY = "welcome-seen";

/** Greeting popup, shown once per browser tab. Closes with a button, Esc, or a click outside it. */
export function Welcome() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    // Storage can be blocked by privacy settings; then the greeting simply shows on every load.
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {}
    // Let the page appear first.
    const timer = setTimeout(() => {
      ref.current?.showModal();
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="welcome-title"
      data-lenis-prevent
      // The content fills the dialog, so a click on the dialog itself is a click outside the box.
      onClick={(e) => e.target === e.currentTarget && close()}
      className="welcome m-auto w-[min(26rem,calc(100vw-2rem))] rounded-[1.25rem] bg-surface text-ink"
    >
      <div className="card px-6 py-8 text-center sm:px-8">
        <div className="spin-border mx-auto size-24 rounded-full p-[3px]">
          <Image
            src="/profile.jpg"
            alt=""
            width={90}
            height={90}
            className="size-full rounded-full bg-white object-cover object-top"
          />
        </div>
        <p lang="km" className="mt-5 text-lg text-accent">
          {welcome.khmer}
        </p>
        <h2 id="welcome-title" className="mt-1 text-2xl font-semibold tracking-tight">
          {welcome.title} <span aria-hidden className="wave inline-block">👋</span>
        </h2>
        <p className="mt-3 leading-relaxed text-muted">
          I&apos;m {profile.name}, {profile.role}. {welcome.text}
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={close}
            className="btn-shimmer flex-1 cursor-pointer rounded-xl bg-gradient-to-r from-accent to-accent-2 px-5 py-3 font-medium text-bg"
          >
            Explore My Work
          </button>
          <a
            href="#contact"
            onClick={close}
            className="flex-1 rounded-xl border border-line bg-white/[0.03] px-5 py-3 font-medium transition hover:border-accent/50"
          >
            Get In Touch
          </a>
        </div>
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 grid size-10 cursor-pointer place-items-center rounded-xl text-muted transition hover:bg-white/10 hover:text-ink"
        >
          <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}
