"use client";

import { useSyncExternalStore } from "react";

// Durations are counted in Cambodia time (UTC+7) so every visitor sees the same numbers.
const TZ_OFFSET_MS = 7 * 60 * 60 * 1000;

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** "3 yrs 6 mos" style label. */
export function formatMonths(total: number) {
  const y = Math.floor(total / 12);
  const m = total % 12;
  return [y && plural(y, "yr", "yrs"), m && plural(m, "mo", "mos")].filter(Boolean).join(" ") || "< 1 mo";
}

/**
 * Length of a finished job, counting both the first and last month (like LinkedIn).
 * Dates are "YYYY-MM" or "YYYY-MM-DD"; returns null if a month is missing.
 */
export function pastDuration(start: string, end: string) {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end.split("-").map(Number);
  if (!sm || !em) return null;
  return formatMonths((ey - sy) * 12 + (em - sm) + 1);
}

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

/** Short live label for a tab: "5 mos 25 days". */
export function LiveShort({ since }: { since: string }) {
  const now = useNow();
  if (now === null) return <span>&nbsp;</span>;
  const e = elapsedSince(since, now);
  return (
    <span>
      {[e.years && plural(e.years, "yr", "yrs"), e.months && plural(e.months, "mo", "mos"), plural(e.days, "day", "days")]
        .filter(Boolean)
        .join(" ")}
    </span>
  );
}

/** Ticking counter: years · months · days · hours · minutes · seconds. */
export function LiveCounter({ since }: { since: string }) {
  const now = useNow();
  const e = now === null ? null : elapsedSince(since, now);
  const pad = (n: number) => String(n).padStart(2, "0");
  const units: [string, string][] = [
    ["Years", e ? String(e.years) : "–"],
    ["Months", e ? String(e.months) : "–"],
    ["Days", e ? String(e.days) : "–"],
    ["Hours", e ? pad(e.hours) : "––"],
    ["Mins", e ? pad(e.minutes) : "––"],
    ["Secs", e ? pad(e.seconds) : "––"],
  ];

  return (
    <div className="rounded-2xl border border-accent/30 bg-accent/[0.05] p-4">
      <p className="flex items-center gap-2 text-xs text-muted">
        <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
        Time in current position
      </p>
      <div className="mt-3 grid grid-cols-6 gap-2 text-center" role="timer" aria-live="off">
        {units.map(([label, value]) => (
          <div key={label} className="rounded-xl bg-bg/60 px-1 py-2.5">
            <p className="font-mono text-xl font-semibold tabular-nums text-accent sm:text-2xl">{value}</p>
            <p className="mt-0.5 text-[10px] tracking-wide text-muted uppercase">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
