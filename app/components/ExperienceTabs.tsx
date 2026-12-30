"use client";

import { useState } from "react";
import type { Job } from "../data";
import { LiveCounter, LiveShort, pastDuration } from "./Duration";

function DurationLabel({ job }: { job: Job }) {
  if (!job.end) return <LiveShort since={job.start} />;
  return <>{pastDuration(job.start, job.end)}</>;
}

export function ExperienceTabs({ jobs }: { jobs: Job[] }) {
  const [i, setI] = useState(0);
  const job = jobs[i];

  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <div role="tablist" aria-label="Employers" className="flex gap-2 overflow-x-auto md:flex-col">
        {jobs.map((j, idx) => (
          <button
            key={j.company}
            role="tab"
            id={`tab-${idx}`}
            aria-selected={i === idx}
            aria-controls="job-panel"
            onClick={() => setI(idx)}
            className={`shrink-0 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
              i === idx
                ? "border-accent/50 bg-accent/10 text-ink"
                : "border-line text-muted hover:border-line hover:bg-white/[0.03] hover:text-ink"
            }`}
          >
            <span className="flex items-center gap-2 font-medium">
              {j.short}
              {!j.end && <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" aria-label="Current" />}
            </span>
            {j.period && <span className="mt-0.5 block font-mono text-xs opacity-70">{j.period}</span>}
            {(!j.end || pastDuration(j.start, j.end)) && (
              <span className={`mt-1 block text-xs ${i === idx ? "text-accent" : "text-accent/70"}`}>
                <DurationLabel job={j} />
              </span>
            )}
          </button>
        ))}
      </div>

      <div id="job-panel" role="tabpanel" aria-labelledby={`tab-${i}`} key={job.company} className="card fade-up p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-semibold">{job.role}</h3>
            <p className="mt-1 text-accent">{job.company}</p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            {job.period && (
              <span className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
                {job.period}
              </span>
            )}
            {job.end && pastDuration(job.start, job.end) && (
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                {pastDuration(job.start, job.end)}
              </span>
            )}
          </div>
        </div>

        {!job.end && (
          <div className="mt-6">
            <LiveCounter since={job.start} />
          </div>
        )}

        <ul className="mt-6 space-y-3">
          {job.points.map((p) => (
            <li key={p} className="flex gap-3 text-muted">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {job.tags.map((t) => (
            <span key={t} className="rounded-full bg-accent-2/10 px-3 py-1 text-xs text-accent-2">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
