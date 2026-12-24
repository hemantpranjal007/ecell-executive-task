import ecellLogo from "../assets/ecell-logo.webp";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigate }) {
  return (
    <footer className="border-t border-white/[0.07] bg-[#050508]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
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
                  SMVIT · Bengaluru
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              The Entrepreneurship Cell of Sir M. Visvesvaraya Institute of
              Technology, Bengaluru — fostering an entrepreneurial mindset and
              startup culture on campus since 2021.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-mono-code text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
              Navigation
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="transition hover:text-white"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("login")}
                  className="transition hover:text-white"
                >
                  Login
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate("signup")}
                  className="transition hover:text-white"
                >
                  Sign Up
                </button>
              </li>
              <li>
                <a
                  href="https://www.ecellsmvit.in"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-purple-300"
                >
                  Official Website ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Official Contact & Socials */}
          <div className="md:col-span-4">
            <h3 className="font-mono-code text-[11px] font-semibold tracking-[0.18em] text-zinc-500 uppercase">
              Official Channels
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href="mailto:ecellsmvit@gmail.com"
                  className="transition hover:text-purple-300"
                >
                  ecellsmvit@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="mailto:connect.ecellsmvit@gmail.com"
                  className="transition hover:text-purple-300"
                >
                  connect.ecellsmvit@gmail.com
                </a>
              </li>
              <li className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
                <a
                  href="https://www.instagram.com/ecellsmvit"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-purple-300"
                >
                  Instagram ↗
                </a>
                <a
                  href="https://www.linkedin.com/company/e-cell-sirmvit"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-purple-300"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://twitter.com/ecellsmvit"
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-purple-300"
                >
                  X (Twitter) ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© {CURRENT_YEAR} E-Cell SMVIT. All rights reserved.</p>
          <p className="font-mono-code text-[11px] text-zinc-500">
            SMVIT ENTREPRENEURSHIP CELL • BENGALURU
          </p>
        </div>
      </div>
    </footer>
  );
}
