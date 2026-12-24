import {
  ArrowRightIcon,
  NetworkIcon,
  RocketIcon,
  SparkIcon,
} from "./Icons";

const OFFICIAL_STATS = [
  { value: "4+", label: "Years", detail: "Re-established in 2021" },
  { value: "20+", label: "Speakers", detail: "Founders & industry leaders" },
  { value: "15+", label: "Events", detail: "Competitions, workshops & expos" },
  { value: "3000+", label: "Footfall", detail: "Student & campus participation" },
];

const FOUNDATION_CARDS = [
  {
    id: "01",
    tag: "ABOUT E-CELL SMVIT",
    title: "Campus Startup Launchpad",
    description:
      "Re-established in 2021, E-Cell SMVIT has represented the institute on national stages including NEC by IIT Bombay (16th place) and IIT Madras, while organizing startup expos, competitions, and networking events on campus.",
    icon: RocketIcon,
  },
  {
    id: "02",
    tag: "OUR MISSION",
    title: "Self-Sustaining Founder Hub",
    description:
      "Building a vibrant campus ecosystem that connects SMVIT students with industry leaders, decodes real market needs, and provides hands-on mentorship to start building with confidence.",
    icon: NetworkIcon,
  },
  {
    id: "03",
    tag: "OUR VISION",
    title: "Innovation Labs & Ecosystem",
    description:
      "Nurturing student entrepreneurship through workshops, ideathons, hackathons, industry partnerships, and an alumni network extending opportunities beyond campus.",
    icon: SparkIcon,
  },
];

const OFFICIAL_DOMAINS = [
  {
    code: "01",
    name: "Corporate Relations",
    focus: "Industry partnerships, sponsorships, speaker outreach, and founder relations.",
  },
  {
    code: "02",
    name: "Operations",
    focus: "On-ground execution, campus logistics, and cross-team event coordination.",
  },
  {
    code: "03",
    name: "Events & Marketing",
    focus: "Ideathons, competitions, campus campaigns, and student community engagement.",
  },
  {
    code: "04",
    name: "Design & Media",
    focus: "Brand identity, visual storytelling, event creatives, and digital media.",
  },
  {
    code: "05",
    name: "Tech",
    focus: "Web platforms, member portals, digital infrastructure, and technical initiatives.",
  },
];

const BACKED_STARTUPS = ["Raahe.co", "AERS", "ShareWallet", "Tvara"];

export default function LandingPage({ isLoggedIn, onNavigate }) {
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
          {/* Eyebrow */}
          <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-purple-500/25 bg-purple-500/[0.08] px-4 py-1.5 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            <span className="font-mono-code text-[11px] font-medium tracking-[0.18em] text-purple-200 uppercase">
              ENTREPRENEURSHIP • INNOVATION • LEADERSHIP
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up delay-100 mx-auto mt-7 max-w-4xl font-display text-5xl leading-[0.98] font-extrabold tracking-[-0.04em] text-white sm:text-7xl lg:text-[88px]">
            Build. <span className="text-gradient-accent">Innovate.</span>
            <br />
            Lead.
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-up delay-200 mx-auto mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg sm:leading-8">
            Empowering students at{" "}
            <span className="font-medium text-zinc-200">
              SMVIT Bengaluru
            </span>{" "}
            to transform ideas into impactful ventures through mentorship,
            competitions, and industry collaboration.
          </p>

          {/* CTAs */}
          <div className="animate-fade-up delay-300 mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-[0_12px_36px_rgba(255,255,255,0.16)] transition duration-200 hover:-translate-y-0.5 hover:bg-zinc-100 sm:w-auto"
            >
              <span>{isLoggedIn ? "Open Dashboard" : "Get Started"}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate(isLoggedIn ? "dashboard" : "login")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-zinc-200 backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-purple-400/45 hover:bg-purple-500/10 hover:text-white sm:w-auto"
            >
              <span>{isLoggedIn ? "Member Profile" : "Login"}</span>
            </button>
          </div>

          {/* Official E-Cell SMVIT Stats */}
          <div className="mt-16 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0b11]/85 backdrop-blur-xl lg:grid-cols-4">
            {OFFICIAL_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-6 text-left transition hover:bg-white/[0.02] sm:p-7 ${
                  idx !== 0
                    ? "border-white/[0.07] max-lg:odd:border-r lg:border-l"
                    : "max-lg:border-r max-lg:border-white/[0.07]"
                } ${idx < 2 ? "max-lg:border-b max-lg:border-white/[0.07]" : ""}`}
              >
                <div className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1.5 text-sm font-semibold text-zinc-200 uppercase tracking-wide">
                  {stat.label}
                </div>
                <div className="mt-0.5 text-xs text-zinc-500">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ABOUT, MISSION & VISION ================= */}
      <section
        id="about"
        className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono-code text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
                Think • Create • Lead
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Where aspiration meets opportunity.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              More than a campus club — a student-driven launchpad fostering
              innovation and entrepreneurial leadership at SMVIT.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {FOUNDATION_CARDS.map((item) => {
              const IconComponent = item.icon;
              return (
                <article
                  key={item.id}
                  className="card-surface group flex flex-col justify-between rounded-2xl p-7 sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-purple-300 transition group-hover:border-purple-400/50 group-hover:bg-purple-500/20">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="font-mono-code text-xs text-zinc-600">
                        {item.id}
                      </span>
                    </div>

                    <div className="mt-6 font-mono-code text-[11px] font-medium tracking-[0.16em] text-purple-300/90 uppercase">
                      {item.tag}
                    </div>
                    <h3 className="mt-2 font-display text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= OFFICIAL FUNCTIONAL DOMAINS ================= */}
      <section
        id="domains"
        className="scroll-mt-20 border-t border-white/[0.06] bg-[#08080d]/60 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono-code text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
                Functional Teams
              </span>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Five Core Wings of E-Cell SMVIT
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-400">
              Specialized student teams driving operations, partnerships, events,
              media, and technology across the cell.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {OFFICIAL_DOMAINS.map((domain) => (
              <div
                key={domain.code}
                className="card-surface flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <span className="font-mono-code text-xs text-purple-400">
                    {domain.code}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-white">
                    {domain.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {domain.focus}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STARTUPS BACKED & PORTAL CTA ================= */}
      <section
        id="ventures"
        className="scroll-mt-20 border-t border-white/[0.06] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          {/* Backed Startups Strip */}
          <div className="mb-14 text-center">
            <span className="font-mono-code text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase">
              Startups Backed By E-Cell SMVIT
            </span>
            <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              {BACKED_STARTUPS.map((startup) => (
                <div
                  key={startup}
                  className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-4 font-display text-base font-bold tracking-tight text-zinc-200 transition hover:border-purple-500/35 hover:text-white"
                >
                  {startup}
                </div>
              ))}
            </div>
          </div>

          {/* Portal CTA */}
          <div className="relative overflow-hidden rounded-3xl border border-purple-500/25 bg-gradient-to-b from-[#131122] to-[#0a0a10] px-6 py-14 text-center shadow-[0_30px_90px_-30px_rgba(168,85,247,0.3)] sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute -top-28 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-purple-600/20 blur-3xl" />

            <span className="relative font-mono-code text-xs font-semibold tracking-[0.2em] text-purple-300 uppercase">
              Member Portal
            </span>
            <h2 className="relative mx-auto mt-3 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Connect with E-Cell SMVIT.
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              Sign in with Google or create an account to access the member
              portal, select your domain preference, and reach out to the team.
            </p>

            <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handlePrimaryAction}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-zinc-100 sm:w-auto"
              >
                <span>{isLoggedIn ? "Go to Dashboard" : "Create Account"}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
              {!isLoggedIn && (
                <button
                  type="button"
                  onClick={() => onNavigate("login")}
                  className="inline-flex w-full items-center justify-center rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-white/30 hover:text-white sm:w-auto"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
