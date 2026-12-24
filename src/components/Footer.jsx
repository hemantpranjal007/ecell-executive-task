import ecellLogo from "../assets/ecell-logo.webp";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-white/[0.07] bg-[#050508]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] p-1.5">
                <img
                  src={ecellLogo}
                  alt="E-Cell SMVIT"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-display text-sm font-bold tracking-wider text-white">
                  E-CELL SMVIT
                </div>
                <div className="font-mono-code text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                  Sir M. Visvesvaraya Institute of Technology
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-zinc-400">
              Catalyzing student entrepreneurship in Bengaluru through technical
              incubation, founder mentorship, and zero-to-one product sprints.
            </p>
          </div>

          {/* Portal Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono-code text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
              Portal
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="transition hover:text-white"
                >
                  Home & Initiatives
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("login")}
                  className="transition hover:text-white"
                >
                  Member Sign In
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("signup")}
                  className="transition hover:text-white"
                >
                  Cohort Registration
                </button>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <h3 className="font-mono-code text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
              Connect
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href="https://github.com/hemantpranjal007/ecell-executive-task"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-purple-300"
                >
                  GitHub Repository ↗
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-purple-300"
                >
                  LinkedIn Network ↗
                </a>
              </li>
              <li>
                <a
                  href="mailto:ecell@sirmvit.edu"
                  className="transition hover:text-purple-300"
                >
                  ecell@sirmvit.edu
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} E-Cell SMVIT Bengaluru. All rights reserved.</p>
          <p className="font-mono-code text-[11px] text-zinc-500">
            AUTHENTICATION &amp; MEMBER PORTAL • V2.0
          </p>
        </div>
      </div>
    </footer>
  );
}
