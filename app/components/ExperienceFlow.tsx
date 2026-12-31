import Image from "next/image";
import type { Job } from "../data";
import { translator, type Lang } from "../translations";
import { LiveCounter } from "./Duration";

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** "3 yrs 6 mos" style label. */
function formatMonths(total: number, lang: Lang) {
  const y = Math.floor(total / 12);
  const m = total % 12;
  if (lang === "km") return [y && `${y} ឆ្នាំ`, m && `${m} ខែ`].filter(Boolean).join(" ") || "< 1 ខែ";
  return [y && plural(y, "yr", "yrs"), m && plural(m, "mo", "mos")].filter(Boolean).join(" ") || "< 1 mo";
}

/**
 * Length of a finished job, counting both the first and last month (like LinkedIn).
 * Dates are "YYYY-MM" or "YYYY-MM-DD"; returns null if a month is missing.
 */
function pastDuration(start: string, end: string, lang: Lang) {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end.split("-").map(Number);
  if (!sm || !em) return null;
  return formatMonths((ey - sy) * 12 + (em - sm) + 1, lang);
}

/**
 * A line with a light that keeps running along it (animated by .route-light in globals.css).
 * Paths are drawn bottom to top, so the light climbs from the older job to the newer one.
 */
function LightPath({ d }: { d: string }) {
  return (
    <>
      <path d={d} pathLength={100} className="route-line stroke-accent/35" />
      <g className="route-glow">
        <path d={d} pathLength={100} className="route-light route-tail" />
        <path d={d} pathLength={100} className="route-light route-head" />
      </g>
    </>
  );
}

/**
 * Curved line from one job card to the next. Cards are 72% wide and alternate sides on desktop,
 * so their centres sit at 36% and 64%. On smaller screens the line is straight.
 */
function Connector({ toRight }: { toRight: boolean }) {
  return (
    <div aria-hidden className="route-link relative h-12 lg:h-20">
      <svg
        viewBox="0 0 20 48"
        fill="none"
        className="absolute inset-y-0 left-1/2 h-full w-5 -translate-x-1/2 overflow-visible lg:hidden"
      >
        <LightPath d="M10 48V0" />
      </svg>
      <svg
        viewBox="0 0 309 80"
        preserveAspectRatio="none"
        fill="none"
        className={`absolute inset-y-0 left-[36%] hidden h-full w-[28%] overflow-visible lg:block ${toRight ? "" : "-scale-x-100"}`}
      >
        <LightPath d="M309 80V58A18 18 0 0 0 291 40H18A18 18 0 0 1 0 22V0" />
      </svg>
    </div>
  );
}

function JobCard({ job, lang }: { job: Job; lang: Lang }) {
  const t = translator(lang);
  const duration = job.end && pastDuration(job.start, job.end, lang);
  return (
    <article className={`card p-5 sm:p-6 ${job.end ? "" : "!border-accent/70"}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 gap-3">
          <Image
            src={`/companies/${job.logo}.png`}
            alt=""
            width={56}
            height={56}
            className="size-14 shrink-0 rounded-xl border border-white/15 bg-white"
          />
          <div className="min-w-0">
            <h3 className="text-lg leading-snug font-semibold">{job.role}</h3>
            <p className="mt-0.5 text-sm text-accent">{job.company}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-lg border border-white/15 px-2.5 py-1 font-mono text-xs text-muted">{job.period}</span>
          {duration && (
            <span className="rounded-lg bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">{duration}</span>
          )}
        </div>
      </div>

      {!job.end && (
        <div className="mt-5">
          <LiveCounter
            since={job.start}
            title={t("Time in current position")}
            labels={t(["Years", "Months", "Days", "Hours", "Mins", "Secs"])}
          />
        </div>
      )}

      <ul className="mt-5 grid gap-x-8 gap-y-3 text-sm leading-relaxed text-muted sm:grid-cols-2">
        {job.points.map((p) => (
          <li key={p} className="job-point flex gap-3">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
            <span>{p}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
        {job.tags.map((t) => (
          <span key={t} className="rounded-lg border border-accent-2/30 bg-accent-2/10 px-2.5 py-1 text-xs text-accent-2">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}

/** Every job with its description, linked one to the next, newest first. */
export function ExperienceFlow({ jobs, lang }: { jobs: Job[]; lang: Lang }) {
  return (
    <ol>
      {jobs.map((job, i) => (
        <li key={job.company}>
          {i > 0 && <Connector toRight={i % 2 === 1} />}
          <div className={`job-slide lg:w-[72%] ${i % 2 === 1 ? "from-right lg:ml-auto" : "from-left"}`}>
            <JobCard job={job} lang={lang} />
          </div>
        </li>
      ))}
    </ol>
  );
}
