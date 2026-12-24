import { useState } from "react";
import {
  ArrowRightIcon,
  NetworkIcon,
  RocketIcon,
  ShieldCheckIcon,
  SparkIcon,
} from "./Icons";

const METRICS = [
  { value: "25+", label: "Student Ventures", detail: "Incubated on campus" },
  { value: "₹12L+", label: "Prize & Grant Pool", detail: "Across annual tracks" },
  { value: "40+", label: "Operators & Mentors", detail: "Bengaluru startup ecosystem" },
  { value: "1,500+", label: "Active Builders", detail: "Engineers, designers & leads" },
];

const PILLARS = [
  {
    id: "01",
    tag: "VENTURE INCUBATION",
    title: "Zero-to-One Product Lab",
    description:
      "Transform raw technical concepts into validated MVPs through structured sprint reviews, user discovery frameworks, and architecture clinics.",
    highlights: ["Weekly MVP code & design reviews", "Cloud & tooling credits guidance", "Pre-seed pitch deck teardown"],
    icon: RocketIcon,
  },
  {
    id: "02",
    tag: "ECOSYSTEM ACCESS",
    title: "Bengaluru Founder Network",
    description:
      "Direct proximity to early-stage founders, angel operators, and alumni builders shipping production products from India's startup capital.",
    highlights: ["Closed-door founder firesides", "1:1 operator office hours", "Internship & founding-engineer pipeline"],
    icon: NetworkIcon,
  },
  {
    id: "03",
    tag: "FLAGSHIP ARENAS",
    title: "E-Summit & Ventureathons",
    description:
      "High-stakes 36-hour build sprints, live VC pitch tanks, and case competitions engineered to test execution speed under real constraints.",
    highlights: ["Live investor jury evaluations", "Cross-disciplinary team matchmaking", "Direct Demo Day showcase"],
    icon: SparkIcon,
  },
];

const INITIATIVES = [
  {
    id: "pitch-tank",
    category: "Flagship",
    status: "APPLICATIONS OPEN",
    statusTone: "emerald",
    code: "TRK-01",
    title: "Campus Pitch Tank '26",
    schedule: "Cohort Screening • SMVIT Auditorium",
    summary:
      "Present a working prototype or validated problem statement to a panel of seed-stage operators and micro-VC analysts.",
    deliverable: "6-min live pitch + 4-min Q&A",
  },
  {
    id: "mvp-sprint",
    category: "Technical",
    status: "WEEKEND COHORT",
    statusTone: "purple",
    code: "TRK-02",
    title: "48-Hour Zero-to-MVP Build",
    schedule: "Bi-weekly • Tech & Product Wing",
    summary:
      "Ship a functional full-stack or AI-native product over one weekend with technical executives reviewing deployment and UX.",
    deliverable: "Deployed URL + GitHub repo",
  },
  {
    id: "fellowship",
    category: "Incubation",
    status: "SELECTIVE ENTRY",
    statusTone: "amber",
    code: "TRK-03",
    title: "Executive & Founder Fellowship",
    schedule: "12-Week Semester Track",
    summary:
      "Hands-on leadership program across Technical, Venture Strategy, Growth, and Operations verticals inside E-Cell SMVIT.",
    deliverable: "Portfolio venture or cell initiative",
  },
];

export default function LandingPage({ isLoggedIn, onNavigate }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredInitiatives =
    activeFilter === "All"
      ? INITIATIVES
      : INITIATIVES.filter((item) => item.category === activeFilter);

  const handlePrimaryAction = () => {
    onNavigate(isLoggedIn ? "dashboard" : "signup");
  };

  return (
    <main className="relative flex-1">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0" />
        <div className="hero-spotlight pointer-events-none absolute inset-x-0 top-0 h-[560px]" />

        <div className="relative z-10 mx-auto max-w-6xl px-5 text-center sm:px-8">
          {/* Status Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-purple-500/25 bg-purple-500/[0.08] px-4 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-purple-400" />
            </span>
            <span className="font-mono-code text-[11px] font-medium tracking-[0.18em] text-purple-200 uppercase">
              Entrepreneurship • Innovation • Leadership
            </span>
          </div>

          {/* Display Headline */}
          <h1 className="animate-fade-up delay-100 mx-auto mt-7 max-w-4xl font-display text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] text-white sm:text-7xl lg:text-[88px]">
            Build. <span className="text-gradient-accent">Innovate.</span>
            <br />
            Lead.
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-up delay-200 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg sm:leading-8">
            The official founder and executive portal of{" "}
            <span className="font-medium text-zinc-200">E-Cell SMVIT Bengaluru</span>.
            Empowering student builders to validate ideas, ship real products, and
            scale high-conviction ventures.
          </p>

          {/* CTA Controls */}
          <div className="animate-fade-up delay-300 mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-[0_12px_36px_rgba(255,255,255,0.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-zinc-100 sm:w-auto"
            >
              <span>{isLoggedIn ? "Open Member Portal" : "Get Started"}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate(isLoggedIn ? "dashboard" : "login")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/45 hover:bg-purple-500/10 hover:text-white sm:w-auto"
            >
              <span>{isLoggedIn ? "View Active Sprints" : "Member Sign In"}</span>
            </button>
          </div>

          {/* Trust Micro-note */}
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-zinc-500">
            <ShieldCheckIcon className="h-4 w-4 text-purple-400" />
            <span>Instant access via Google OAuth 2.0 or E-Cell Member Credentials</span>
          </div>

          {/* Metrics Strip */}
          <div className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0b11]/85 backdrop-blur-xl lg:grid-cols-4">
            {METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`p-6 text-left transition hover:bg-white/[0.02] sm:p-7 ${
                  idx !== 0 ? "border-white/[0.07] max-lg:odd:border-r lg:border-l" : "max-lg:border-r max-lg:border-white/[0.07]"
                } ${idx < 2 ? "max-lg:border-b max-lg:border-white/[0.07]" : ""}`}
              >
                <div className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {metric.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-zinc-200">
                  {metric.label}
                </div>
                <div className="mt-0.5 text-xs text-zinc-500">{metric.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CORE PILLARS SECTION ================= */}
      <section
        id="pillars"
        className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono-code text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
                01 // Core Architecture
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built for builders, not spectators.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              Every initiative inside E-Cell SMVIT compresses the distance between a
              dorm-room prototype and a market-tested venture.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {PILLARS.map((pillar) => {
              const IconComponent = pillar.icon;
              return (
                <article
                  key={pillar.id}
                  className="card-surface group relative flex flex-col justify-between rounded-2xl p-7 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-300 transition group-hover:border-purple-400/50 group-hover:bg-purple-500/20">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="font-mono-code text-xs text-zinc-600">
                        {pillar.id}
                      </span>
                    </div>

                    <div className="mt-6 font-mono-code text-[11px] font-medium tracking-[0.16em] text-purple-300/90 uppercase">
                      {pillar.tag}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {pillar.description}
                    </p>
                  </div>

                  <ul className="mt-7 space-y-2.5 border-t border-white/[0.07] pt-5">
                    {pillar.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs font-medium text-zinc-300"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= PROGRAMS & PIPELINE SECTION ================= */}
      <section
        id="programs"
        className="scroll-mt-20 border-t border-white/[0.06] bg-[#08080d]/60 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="font-mono-code text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
                02 // Active Tracks
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Upcoming Sprints &amp; Cohorts
              </h2>
            </div>

            {/* Filter Pills */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#0c0c13] p-1">
              {["All", "Flagship", "Technical", "Incubation"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                    activeFilter === tab
                      ? "bg-white text-zinc-950 shadow-sm"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {filteredInitiatives.map((track) => {
              const badgeClass =
                track.statusTone === "emerald"
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                  : track.statusTone === "amber"
                    ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                    : "border-purple-500/30 bg-purple-500/10 text-purple-300";

              return (
                <div
                  key={track.id}
                  className="card-surface flex flex-col justify-between rounded-2xl p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-xs text-zinc-500">
                        {track.code} • {track.category.toUpperCase()}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono-code text-[10px] font-semibold tracking-wider ${badgeClass}`}
                      >
                        {track.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-white">
                      {track.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-purple-300/80">
                      {track.schedule}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-zinc-400">
                      {track.summary}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-white/[0.07] pt-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-mono-code text-[10px] tracking-wider text-zinc-500 uppercase">
                          Output
                        </div>
                        <div className="text-xs font-medium text-zinc-300">
                          {track.deliverable}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handlePrimaryAction}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:border-purple-400/50 hover:bg-purple-500/15"
                      >
                        <span>{isLoggedIn ? "RSVP in Portal" : "Apply"}</span>
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= ECOSYSTEM CTA BANNER ================= */}
      <section
        id="ecosystem"
        className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-purple-500/25 bg-gradient-to-b from-[#131122] to-[#0a0a10] px-6 py-14 text-center shadow-[0_30px_90px_-30px_rgba(168,85,247,0.3)] sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute -top-28 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl" />

            <span className="relative font-mono-code text-xs font-semibold tracking-[0.2em] text-purple-300 uppercase">
              03 // Member Access
            </span>
            <h2 className="relative mx-auto mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Ready to step inside the E-Cell SMVIT ecosystem?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Authenticate once to claim your digital member pass, RSVP for active
              technical sprints, and submit venture concepts for executive review.
            </p>

            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-zinc-100 sm:w-auto"
              >
                <span>
                  {isLoggedIn ? "Launch Member Dashboard" : "Create Member Account"}
                </span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
              {!isLoggedIn && (
                <button
                  type="button"
                  onClick={() => onNavigate("login")}
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-white/30 hover:text-white sm:w-auto"
                >
                  Existing Member Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
