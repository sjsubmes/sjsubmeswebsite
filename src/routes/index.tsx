import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Instagram, MapPin, Users } from "lucide-react";
import { CALENDAR_SRC, HOME_IMAGES, LOGO } from "@/lib/site";
import { cn } from "@/lib/utils";

const TITLE = "SJSU BMES — Biomedical Engineering Society at San Jose State";
const DESC = "Official Site of the Biomedical Engineering Society Chapter at San Jose State University";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: HOME_IMAGES.collage },
      { name: "twitter:image", content: HOME_IMAGES.collage },
    ],
  }),
  component: Index,
});

const MISSION = [
  {
    title: "Contribute to SJSU BMES student members",
    points: ["Immerse members in a supportive community that aids in the fulfillment of their academic, professional and personal goals."],
  },
  {
    title: "Contribute to biomedical engineering students",
    points: [
      "Organize poster presentations and student research competitions which give all biomedical engineering students a platform to present their work.",
      "Organize professional networking sessions and industry events such as company tours to expose members to the industry early.",
    ],
  },
  {
    title: "Contribute to the SJSU student body",
    points: ["Promote networking and professional advancement by inviting speakers and industry experts in the field to San Jose State University."],
  },
  {
    title: "Contribute to the local biomedical device community",
    points: ["Facilitate the transfer of knowledge between industry professionals, students, and researchers with the Bay Area Biomedical Device Conference."],
  },
];

const AWARDS: [string, string][] = [
  ["2023", "Student Organization President of the Year Award"],
  ["2022", "Outstanding Engagement Program"],
  ["2022", "Most Outstanding Academic & Honorary Organization of the Year"],
  ["2022", "BMES Chapter Travel Award"],
  ["2018", "BMES Chapter Commendable Achievement Award - Atlanta, GA"],
  ["2015", "UC Davis Make-A-Thon Most Creative Design Award"],
  ["2015", "Most Outstanding Academic/Honorary Student Organization"],
  ["2014", "Outstanding Student Chapter Award"],
  ["2012", "Student Leadership Award"],
  ["2012", "Student Chapter Meritorious Award"],
  ["2012", "Advisor of the Year Award"],
  ["2011", "Student Chapter Commendable Achievement Award"],
  ["2010", "Outstanding New Program at San Jose State University"],
  ["2010", "BMES Student Chapter Honorable Mention Award"],
];

function Eyebrow({ children, onDark = false }: { children: React.ReactNode; onDark?: boolean }) {
  return (
    <p
      className={cn(
        "text-xs font-semibold uppercase tracking-[0.25em]",
        onDark ? "text-primary-foreground/80" : "text-silver",
      )}
    >
      {children}
    </p>
  );
}

function Index() {
  return (
    <>
      {/* Welcome */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <img src={HOME_IMAGES.collage} alt="SJSU BMES photo collage" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:py-36 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Eyebrow onDark>Est. Spring 2008 · San José State University</Eyebrow>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] md:text-7xl">Welcome</h1>
            <p className="mt-6 max-w-xl text-lg text-primary-foreground/85 md:text-xl">
              Official Site of the Biomedical Engineering Society Chapter at San Jose State University
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/$slug" params={{ slug: "membership" }} className="inline-flex items-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wider text-primary transition hover:bg-card">
                Become a member <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/$slug" params={{ slug: "babmd-conference" }} className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/40 px-6 py-3 text-sm font-semibold uppercase tracking-wider transition hover:border-primary-foreground/80 hover:text-primary-foreground">
                The Conference
              </Link>
            </div>
          </div>
          <div className="hidden justify-end lg:flex">
            <div className="rounded-xl bg-background p-8 shadow-elegant">
              <img src={LOGO} alt="SJSU BMES" className="w-80" />
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>About us</Eyebrow>
            <h2 className="mt-4 font-display text-4xl text-primary md:text-5xl">A community advancing biomedical engineering.</h2>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-border bg-card p-5">
                <Users className="h-6 w-6 text-silver" />
                <p className="mt-3 font-display text-lg text-primary">Faculty Advisors</p>
              </div>
              <div className="rounded-lg border border-border bg-card p-5">
                <MapPin className="h-6 w-6 text-silver" />
                <p className="mt-3 font-display text-lg text-primary">Clubroom ENGR 182</p>
              </div>
            </div>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>The BMES student chapter was established in Spring 2008 and is composed of graduate and undergraduate students from various engineering and science disciplines, alumni, faculty, and industry professionals.</p>
            <p>Ever since our first meeting, SJSU BMES has been consistently recognized by both San Jose State University and the national Biomedical Engineering Society for outstanding work in promoting the biomedical engineering career.</p>
            <p>From industry tours, professional speakers, poster sessions, networking events, and community service, SJSU BMES members are active in a diversity of events.</p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-secondary py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>Chapter life</Eyebrow>
              <h2 className="mt-4 font-display text-4xl text-primary">Recent moments</h2>
            </div>
            <Link to="/$slug" params={{ slug: "past-event-gallery" }} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-silver">
              Past Event Gallery <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {HOME_IMAGES.gallery.map((src, i) => (
              <a key={src} href={src} target="_blank" rel="noreferrer" className="group overflow-hidden rounded-lg bg-muted shadow-elegant">
                <img src={src} alt={`SJSU BMES event ${i + 1}`} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </a>
            ))}
          </div>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <img src={HOME_IMAGES.group} alt="SJSU BMES group photo" loading="lazy" className="h-full w-full rounded-lg object-cover shadow-elegant" />
            <img src={HOME_IMAGES.showcase} alt="Spartan Showcase" loading="lazy" className="h-full w-full rounded-lg object-cover shadow-elegant" />
          </div>
        </div>
      </section>

      {/* Calendar */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <Eyebrow>What's happening</Eyebrow>
        <h2 className="mt-4 font-display text-4xl text-primary">SJSU BMES Calendar</h2>
        <div className="mt-10 overflow-hidden rounded-xl border border-border bg-card shadow-elegant">
          <div className="h-1.5 bg-silver" />
          <iframe title="SJSU BMES Calendar" src={CALENDAR_SRC} className="h-[620px] w-full" loading="lazy" />
        </div>
      </section>

      {/* Conference + Instagram */}
      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 lg:grid-cols-[1.6fr_1fr]">
        <a href="https://www.biomedicalconference.org/" target="_blank" rel="noreferrer" className="group block overflow-hidden rounded-xl shadow-elegant">
          <img src={HOME_IMAGES.conference} alt="Bay Area Biomedical Device Conference" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
        </a>
        <a href="https://www.instagram.com/sjsu.bmes/" target="_blank" rel="noreferrer" className="flex flex-col justify-between rounded-xl bg-primary p-8 text-primary-foreground shadow-elegant transition hover:brightness-110">
          <Instagram className="h-10 w-10 text-primary-foreground/85" />
          <div className="mt-10">
            <p className="text-sm uppercase tracking-[0.2em] text-primary-foreground/70">Instagram</p>
            <p className="mt-2 font-display text-3xl">@sjsu.bmes</p>
            <p className="mt-3 text-primary-foreground/75">783 followers · 245 posts</p>
            <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-foreground">
              View full profile on Instagram <ArrowRight className="h-4 w-4" />
            </p>
          </div>
        </a>
      </section>

      {/* Mission */}
      <section className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Eyebrow onDark>Mission & objectives</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl">What we work toward</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {MISSION.map((m, i) => (
                <div key={m.title} className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 p-6">
                  <p className="font-display text-3xl text-primary-foreground/70">0{i + 1}</p>
                  <h3 className="mt-3 font-semibold">{m.title}:</h3>
                  {m.points.map((p) => (
                    <p key={p} className="mt-3 text-sm leading-relaxed text-primary-foreground/75">{p}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <figure className="self-center">
            <img src={HOME_IMAGES.poster} alt="SJSU BMES poster" loading="lazy" className="w-full rounded-lg shadow-elegant" />
            <figcaption className="mt-3 text-center text-xs uppercase tracking-[0.2em] text-primary-foreground/60">designed by jacquelyn nguyen</figcaption>
          </figure>
        </div>
      </section>

      {/* Awards */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Eyebrow>Recognition</Eyebrow>
            <h2 className="mt-4 font-display text-4xl text-primary md:text-5xl">Awards</h2>
            <img src={HOME_IMAGES.awards} alt="SJSU BMES award" loading="lazy" className="mt-10 w-full rounded-lg shadow-elegant" />
          </div>
          <ol className="divide-y divide-border border-y border-border">
            {AWARDS.map(([year, name]) => (
              <li key={year + name} className="grid grid-cols-[4.5rem_minmax(0,1fr)] items-baseline gap-4 py-4">
                <span className="font-display text-xl font-semibold text-silver">{year}</span>
                <span className="flex items-start gap-2 text-foreground">
                  <Award className="mt-1 h-4 w-4 shrink-0 text-primary/40" />
                  {name}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <img src={HOME_IMAGES.mailing} alt="SJSU BMES members" loading="lazy" className="max-h-[480px] w-full rounded-xl object-cover shadow-elegant" />
      </section>
    </>
  );
}
