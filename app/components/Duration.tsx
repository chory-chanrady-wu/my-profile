"use client";

import { useSyncExternalStore } from "react";

// Durations are counted in Cambodia time (UTC+7) so every visitor sees the same numbers.
const TZ_OFFSET_MS = 7 * 60 * 60 * 1000;

type Elapsed = { years: number; months: number; days: number; hours: number; minutes: number; seconds: number };

/** Calendar difference between a "YYYY-MM-DD" start (midnight, Cambodia time) and `nowMs`. */
function elapsedSince(start: string, nowMs: number): Elapsed {
  const [sy, sm, sd] = start.split("-").map(Number);
  const n = new Date(nowMs + TZ_OFFSET_MS); // read with getUTC* to get Cambodia wall-clock time
  let years = n.getUTCFullYear() - sy;
  let months = n.getUTCMonth() + 1 - sm;
  let days = n.getUTCDate() - (sd || 1);
  if (days < 0) {
    months -= 1;
    days += new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), 0)).getUTCDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return {
    years,
    months,
    days,
    hours: n.getUTCHours(),
    minutes: n.getUTCMinutes(),
    seconds: n.getUTCSeconds(),
  };
}

// One shared 1-second clock for every live counter on the page.
function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}
const getNow = () => Math.floor(Date.now() / 1000) * 1000;
const getServerNow = () => null;

function useNow() {
  return useSyncExternalStore(subscribe, getNow, getServerNow);
}

/** Ticking counter: years · months · days · hours · minutes · seconds. */
export function LiveCounter({
  since,
  title,
  labels,
}: {
  since: string;
  title: string;
  /** Names for years, months, days, hours, minutes and seconds, in that order. */
  labels: string[];
}) {
  const now = useNow();
  const e = now === null ? null : elapsedSince(since, now);
  const pad = (n: number) => String(n).padStart(2, "0");
  const values = [
    e ? String(e.years) : "–",
    e ? String(e.months) : "–",
    e ? String(e.days) : "–",
    e ? pad(e.hours) : "––",
    e ? pad(e.minutes) : "––",
    e ? pad(e.seconds) : "––",
  ];

  return (
    <div className="light-box rounded-2xl border border-accent/30 bg-accent/[0.05] p-4">
      <p className="flex items-center gap-2 text-xs text-muted">
        <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
        {title}
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6 text-center" role="timer" aria-live="off">
        {values.map((value, i) => (
          <div key={labels[i]} className="rounded-xl bg-bg/60 px-1 py-2.5">
            <p className="font-mono text-xl font-semibold tabular-nums text-accent sm:text-2xl">{value}</p>
            <p className="mt-0.5 text-[10px] tracking-wide text-muted uppercase">{labels[i]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
