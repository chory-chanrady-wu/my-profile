import type { ReactNode } from "react";
import Image from "next/image";
import { Nav } from "./Nav";
import { ExperienceFlow } from "./ExperienceFlow";
import { ContactForm } from "./ContactForm";
import { Icon } from "./icons";
import { BoxLights, CardSpotlight, CountUp, Typewriter } from "./Effects";
import { NetworkBackground } from "./NetworkBackground";
import { TopicGrid } from "./TopicGrid";
import { Welcome } from "./Welcome";
import * as content from "../data";
import { translator, type Lang } from "../translations";

// Structured data: tells Google this page is about a person.
function jsonLd(lang: Lang) {
  const { education, focusAreas, profile, siteUrl } = content;
  const pageUrl = lang === "en" ? siteUrl : `${siteUrl}/km`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: profile.name,
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}/#page`,
        url: pageUrl,
        inLanguage: lang,
        name: `${profile.name} | ${profile.role}`,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: {
          "@type": "Person",
          "@id": `${siteUrl}/#person`,
          name: profile.name,
          url: siteUrl,
          image: `${siteUrl}/profile.jpg`,
          description: profile.tagline,
          jobTitle: profile.role,
          worksFor: { "@type": "Organization", name: profile.company },
          address: { "@type": "PostalAddress", addressLocality: "Phnom Penh", addressCountry: "KH" },
          alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.school })),
          knowsAbout: focusAreas.map((f) => f.title),
          sameAs: [profile.github, profile.linkedin, `https://t.me/${profile.telegram}`].filter(Boolean),
        },
      },
    ],
  };
}

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  // Odd sections (01, 03, 05) sit on the left; even ones mirror to the right.
  const right = Number(index) % 2 === 0;
  return (
    <section
      id={id}
      className={`mx-auto max-w-6xl px-6 py-12 sm:py-16 ${right ? "from-right" : "from-left"}`}
    >
      <div className={`reveal mb-8 flex items-center gap-4 ${right ? "flex-row-reverse text-right" : ""}`}>
        <span className="title-index font-mono text-sm text-accent">{index}</span>
        <h2 className="title-shine text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        <span
          className={`title-line h-px flex-1 from-line to-transparent ${right ? "title-line-right bg-gradient-to-l" : "bg-gradient-to-r"}`}
        />
      </div>
      {children}
    </section>
  );
}

function StatusBadge({ status, live }: { status: string; live: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        live ? "bg-amber-400/10 text-amber-300" : "bg-accent/10 text-accent"
      }`}
    >
      <span className={`size-1.5 rounded-full ${live ? "animate-pulse bg-amber-300" : "bg-accent"}`} />
      {status}
    </span>
  );
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = translator(lang);
  const {
    about,
    certifications,
    courses,
    education,
    experience,
    focusAreas,
    heroPhrases,
    labs,
    languages,
    nav,
    profile,
    projects,
    skillGroups,
  } = t({ ...content });
  const inProgress = t("In Progress");

  const socials = [
    // tone: brand-coloured icon, tinted tile, and a solid fill on hover.
    profile.github && { href: profile.github, label: "GitHub", icon: Icon.github, tone: "text-white border-white/25 bg-white/10 hover:bg-white hover:text-black" },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn", icon: Icon.linkedin, tone: "text-[#0A66C2] border-[#0A66C2]/40 bg-[#0A66C2]/10 hover:bg-[#0A66C2] hover:text-white" },
    { href: `mailto:${profile.email}`, label: t("Email"), icon: Icon.mail, tone: "text-[#EA4335] border-[#EA4335]/40 bg-[#EA4335]/10 hover:bg-[#EA4335] hover:text-white" },
    { href: `https://t.me/${profile.telegram}`, label: "Telegram", icon: Icon.telegram, tone: "text-[#26A5E4] border-[#26A5E4]/40 bg-[#26A5E4]/10 hover:bg-[#26A5E4] hover:text-white" },
    { href: `tel:${profile.phone.replace(/\s/g, "")}`, label: t("Phone"), icon: Icon.phone, tone: "text-[#22C55E] border-[#22C55E]/40 bg-[#22C55E]/10 hover:bg-[#22C55E] hover:text-white" },
  ].filter(Boolean) as { href: string; label: string; icon: (p: object) => ReactNode; tone: string }[];

  // logo: white brand logo in public/icons/; tone: the brand-coloured tile behind it.
  const contacts = [
    { logo: "gmail", tone: "bg-[#EA4335]", label: t("Email"), value: profile.email, href: `mailto:${profile.email}` },
    { logo: "", tone: "bg-[#22C55E]", label: t("Phone"), value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { logo: "telegram", tone: "bg-[#26A5E4]", label: "Telegram", value: `@${profile.telegram}`, href: `https://t.me/${profile.telegram}` },
    {
      logo: "googlemaps",
      tone: "bg-[#4285F4]",
      label: t("Location"),
      value: profile.location.join(", "),
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(content.profile.location.join(", "))}`,
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(lang)).replace(/</g, "\\u003c") }}
      />
      <Nav lang={lang} items={nav} menuLabels={{ open: t("Open menu"), close: t("Close menu") }} />
      <NetworkBackground />
      <CardSpotlight />
      <BoxLights />
      <Welcome />
      <div
        aria-hidden
        className="scroll-progress fixed inset-x-0 top-0 z-[60] h-0.5 bg-gradient-to-r from-accent to-accent-2"
      />

      <main id="top" className="relative overflow-x-clip">
        <div aria-hidden className="bg-aurora pointer-events-none absolute inset-x-0 top-0 h-[60rem]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[60rem] overflow-hidden">
          {/* Soft gradients instead of filter: blur() — same look, far cheaper while scrolling */}
          <div className="blob absolute top-0 right-0 size-[44rem] rounded-full bg-[radial-gradient(circle,rgb(129_140_248/0.16),transparent_65%)] will-change-transform" />
          <div className="blob-slow absolute top-48 -left-24 size-[38rem] rounded-full bg-[radial-gradient(circle,rgb(94_234_212/0.11),transparent_65%)] will-change-transform" />
        </div>
        <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[48rem]" />

        {/* Hero */}
        <section className="relative mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 pt-24 pb-6">
          <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
            <div className="stagger">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-muted">
                <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
                {t("Open to new opportunities")}
              </span>
              <p className="mt-6 font-mono text-accent">{t("Hi, my name is")}</p>
              <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-7xl">{profile.name}</h1>
              <p className="text-gradient mt-3 min-h-[2.5em] text-2xl font-semibold sm:min-h-[1.3em] sm:text-4xl">
                <Typewriter phrases={heroPhrases} />
              </p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.tagline}</p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#experience"
                  className="btn-shimmer rounded-xl bg-gradient-to-r from-accent to-accent-2 px-6 py-3 font-medium text-bg shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:shadow-accent/40"
                >
                  {t("View My Experience")}
                </a>
                <a
                  href="#contact"
                  className="rounded-xl border border-line bg-white/[0.03] px-6 py-3 font-medium transition hover:border-accent/50"
                >
                  {t("Get In Touch")}
                </a>
              </div>

              <div className="mt-8 flex gap-2">
                {socials.map(({ href, label, icon: I, tone }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className={`grid size-11 place-items-center rounded-xl border transition hover:-translate-y-0.5 ${tone}`}
                  >
                    <I />
                  </a>
                ))}
              </div>
            </div>

            {/* Profile card */}
            <div className="fade-up [animation-delay:150ms]">
              <div className="card bob relative overflow-hidden p-6 will-change-transform">
                <div className="absolute -top-32 -right-32 size-80 rounded-full bg-[radial-gradient(circle,rgb(129_140_248/0.28),transparent_65%)]" />
                <div className="spin-border relative rounded-2xl p-[2px]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(1rem-2px)] bg-white">
                    <Image
                      src="/profile.jpg"
                      alt={`Portrait of ${profile.name}`}
                      fill
                      preload
                      sizes="(min-width: 1024px) 380px, 90vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg/90 via-bg/50 to-transparent p-4 pt-16">
                      <p className="font-semibold text-white">{profile.name}</p>
                      <p className="text-sm text-white/75">{t("Phnom Penh, Cambodia")}</p>
                    </div>
                  </div>
                </div>
                <dl className="relative mt-6 space-y-3 border-t border-line pt-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">{t("Currently")}</dt>
                    <dd className="text-right">Wing Bank (Cambodia) Plc</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">{t("Education")}</dt>
                    <dd className="text-right">{t("Master's, Computer Science")}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">{t("Focus")}</dt>
                    <dd className="text-right">{t("App Support · Security")}</dd>
                  </div>
                </dl>
                <div className="relative mt-6 grid grid-cols-3 gap-2 text-center">
                  {(
                    [
                      [certifications.length, 0, t("Certificates")],
                      [experience.length, 0, t("Companies")],
                      [2021, 2000, t("In IT since")],
                    ] as const
                  ).map(([n, from, l]) => (
                    <div key={l} className="rounded-xl bg-white/[0.03] px-2 py-3">
                      <p className="text-xl font-semibold text-accent">
                        <CountUp to={n} from={from} />
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <a
            href="#about"
            className="mx-auto mt-10 flex flex-col items-center gap-2 text-xs text-muted transition hover:text-ink"
          >
            {t("Scroll down")}
            <span className="flex h-8 w-5 justify-center rounded-full border border-line pt-1.5">
              <span className="h-1.5 w-1 animate-bounce rounded-full bg-accent" />
            </span>
          </a>
        </section>

        {/* About */}
        <Section id="about" index="01" title={t("About Me")}>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div className="reveal space-y-5 text-lg leading-relaxed text-muted">
              {about.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {focusAreas.map((f) => {
                return (
                  <div key={f.title} className="card card-hover reveal p-5">
                    <div className="icon-pop flex h-10 w-fit items-center gap-2.5">
                      {f.logos?.map((l) => (
                        <Image
                          key={l.file}
                          src={`/icons/${l.file}.svg`}
                          alt={l.name}
                          title={l.name}
                          width={l.width}
                          height={l.height}
                          unoptimized
                          style={{ width: l.width, height: l.height }}
                        />
                      ))}
                      {f.icons?.map(({ name, icon, tone }) => {
                        const I = Icon[icon];
                        return (
                          <span
                            key={name}
                            role="img"
                            aria-label={name}
                            title={name}
                            className={`grid size-[34px] place-items-center rounded-lg bg-gradient-to-br text-white shadow-lg shadow-black/30 ${tone}`}
                          >
                            <I width={20} height={20} strokeWidth={2.2} />
                          </span>
                        );
                      })}
                    </div>
                    <h3 className="mt-4 font-semibold">{f.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Section>

        {/* Education */}
        <Section id="education" index="02" title={t("Education")}>
          <div className="grid gap-4 md:grid-cols-2">
            {education.map((e) => (
              <div key={e.degree} className="card card-hover reveal p-6">
                <div className="flex items-start justify-between gap-4">
                  <Image
                    src={`/schools/${e.logo}.png`}
                    alt=""
                    width={56}
                    height={56}
                    className="icon-pop size-14 shrink-0 rounded-xl border border-white/15 bg-white"
                  />
                  <StatusBadge status={e.status} live={e.status === inProgress} />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{e.degree}</h3>
                <p className="mt-1 text-accent">{e.school}</p>
                <p className="mt-3 text-sm text-muted">{t("Major")}: {e.major}</p>
                <p className="mt-1 font-mono text-xs text-muted">{e.period}</p>
              </div>
            ))}
          </div>

          <h3 className="reveal mt-10 mb-5 flex items-center gap-2 text-lg font-semibold">
            <Icon.book className="text-accent" /> {t("Courses")}
          </h3>
          <div className="grid gap-4">
            {courses.map((c) => (
              <div key={c.school} className="card card-hover reveal p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 gap-3 sm:gap-4">
                    <Image
                      src={`/schools/${c.logo}.png`}
                      alt=""
                      width={56}
                      height={56}
                      className="size-14 shrink-0 rounded-xl border border-white/15 bg-white"
                    />
                    <div className="min-w-0">
                      <p className="text-xs tracking-wide text-muted uppercase">{t("Development Course")}</p>
                      <h4 className="mt-1 font-semibold">{c.name}</h4>
                      <p className="text-sm text-accent">{c.school}</p>
                      <p className="mt-2 font-mono text-xs text-muted">{c.period}</p>
                    </div>
                  </div>
                  <StatusBadge status={c.status} live={c.status === inProgress} />
                </div>
                {c.topics.length > 0 && (
                  <TopicGrid
                    topics={c.topics}
                    className="mt-4 grid-cols-2 border-t border-line pt-5 sm:grid-cols-3 lg:grid-cols-6"
                  />
                )}
              </div>
            ))}
          </div>

          <h3 className="reveal mt-10 mb-5 flex items-center gap-2 text-lg font-semibold">
            <Icon.award className="text-accent" /> {t("Certifications")}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((c) => (
              <div key={c.name} className="card card-hover reveal flex flex-col p-5">
                <p className="font-medium leading-snug">{c.name}</p>
                <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-sm">
                  <span className="text-accent-2">{c.issuer}</span>
                  <span className="font-mono text-xs text-muted">{c.date}</span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" index="03" title={t("Work Experience")}>
          <ExperienceFlow jobs={experience} lang={lang} />
        </Section>

        {/* Skills */}
        <Section id="skills" index="04" title={t("Skills & Expertise")}>
          <div className="grid gap-4">
            {skillGroups.map((g) => (
              <div key={g.title} className="card reveal p-6">
                <h3 className="font-semibold">{g.title}</h3>
                <TopicGrid
                  topics={g.items}
                  className="mt-4 grid-cols-2 border-t border-line pt-5 sm:grid-cols-4 lg:grid-cols-8"
                />
              </div>
            ))}
            <div className="card reveal p-6">
              <h3 className="font-semibold">{t("Languages")}</h3>
              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                {languages.map((l) => (
                  <div key={l.name}>
                    <div className="flex justify-between text-sm">
                      <span>{l.name}</span>
                      <span className="text-muted">{l.level}</span>
                    </div>
                    <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/[0.05]">
                      <div
                        className="bar-fill h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
                        style={{ width: `${l.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" index="05" title={t("Projects")}>
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="card card-hover reveal overflow-hidden">
                <div className="relative h-44 overflow-hidden border-b border-line bg-gradient-to-br from-accent/15 via-bg to-accent-2/20">
                  <div className="bg-grid absolute inset-0" />
                  <div className="absolute inset-x-8 top-8 bottom-0 rounded-t-xl border border-line bg-surface/90 p-3 shadow-2xl">
                    <div className="flex gap-1.5">
                      <span className="size-2.5 rounded-full bg-red-400/70" />
                      <span className="size-2.5 rounded-full bg-amber-400/70" />
                      <span className="size-2.5 rounded-full bg-emerald-400/70" />
                    </div>
                    <div className="mt-4 grid grid-cols-4 gap-2">
                      {Array.from({ length: 4 }).map((_, k) => (
                        <div key={k} className="h-14 rounded-md bg-white/[0.05]" />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <span key={t} className="rounded-full bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
                    <span className="text-muted">
                      {t("Hosting")}: <span className="text-ink">{p.hosting}</span>
                    </span>
                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                      >
                        {t("View Project")} <Icon.arrow width={16} height={16} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <h3 className="reveal mt-10 mb-5 text-lg font-semibold">{t("Hands-on Labs")}</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {labs.map((l) => {
              const I = Icon[l.icon];
              return (
                <div key={l.title} className="card card-hover reveal p-5">
                  <span className="icon-pop grid size-10 place-items-center rounded-xl bg-accent-2/10 text-accent-2">
                    <I />
                  </span>
                  <h4 className="mt-4 font-semibold">{l.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{l.text}</p>
                </div>
              );
            })}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" index="06" title={t("Get In Touch")}>
          <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
            <div className="reveal">
              <p className="text-lg leading-relaxed text-muted">
                {t("I'm open to new opportunities and collaborations. Feel free to reach out if you'd like to connect!")}
              </p>
              <ul className="mt-8 space-y-3">
                {contacts.map(({ logo, tone, label, value, href }) => {
                  const inner = (
                    <>
                      <span
                        className={`icon-pop grid size-11 shrink-0 place-items-center rounded-xl text-white shadow-lg shadow-black/30 ${tone}`}
                      >
                        {logo ? (
                          <Image src={`/icons/${logo}.svg`} alt="" width={22} height={22} unoptimized />
                        ) : (
                          <Icon.phone width={22} height={22} strokeWidth={2.2} />
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs text-muted">{label}</span>
                        <span className="block break-words">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel="noreferrer"
                          className="card card-hover flex items-center gap-4 p-4"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="card flex items-center gap-4 p-4">{inner}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="reveal">
              <ContactForm
                email={profile.email}
                text={t({
                  title: "Send a message",
                  name: "Name",
                  namePlaceholder: "Your name",
                  email: "Email",
                  message: "Message",
                  messagePlaceholder: "Your message...",
                  send: "Send Message",
                  sent: "Your email app should open with the message ready to send.",
                })}
              />
            </div>
          </div>
        </Section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-muted">
          <p>© 2026 {profile.name}. {t("All rights reserved.")}</p>
        </div>
      </footer>
    </>
  );
}
