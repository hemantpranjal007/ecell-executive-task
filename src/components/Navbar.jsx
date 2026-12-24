import ecellLogo from "../assets/ecell-logo.webp";
import { ArrowRightIcon } from "./Icons";

export default function Navbar({
  page,
  isLoggedIn,
  user,
  onNavigate,
  onLogout,
}) {
  const initials = (user?.name || "Member")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const scrollToSection = (sectionId) => {
    if (page !== "home") {
      onNavigate("home");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.07] bg-[#060609]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Lockup */}
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="group flex items-center gap-3.5 text-left focus:outline-none"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] p-1.5 transition duration-200 group-hover:border-purple-400/40 group-hover:bg-purple-500/10">
            <img
              src={ecellLogo}
              alt="E-Cell SMVIT Emblem"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-[15px] font-bold tracking-wider text-white">
              E-CELL <span className="text-purple-400">SMVIT</span>
            </span>
            <span className="font-mono-code text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
              Bengaluru • Venture Cell
            </span>
          </div>
        </button>

        {/* Center Navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          <button
            type="button"
            onClick={() => scrollToSection("pillars")}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.04] hover:text-white"
          >
            Pillars
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("programs")}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.04] hover:text-white"
          >
            Initiatives
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("ecosystem")}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.04] hover:text-white"
          >
            Ecosystem
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {isLoggedIn ? (
            <>
              {page !== "dashboard" && (
                <button
                  type="button"
                  onClick={() => onNavigate("dashboard")}
                  className="inline-flex items-center gap-2 rounded-full border border-purple-500/35 bg-purple-500/12 px-4 py-2 text-xs font-semibold text-purple-200 transition hover:border-purple-400/60 hover:bg-purple-500/20 sm:text-sm"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-purple-500/30 font-mono-code text-[10px] font-bold text-white">
                    {initials}
                  </span>
                  <span>Member Portal</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              )}
              {page === "dashboard" && (
                <button
                  type="button"
                  onClick={() => onNavigate("home")}
                  className="hidden rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-300 transition hover:border-white/25 hover:text-white sm:inline-flex"
                >
                  Overview
                </button>
              )}
              <button
                type="button"
                onClick={onLogout}
                className="rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-zinc-300 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-red-200 sm:text-sm"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate("login")}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition hover:text-white"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => onNavigate("signup")}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(255,255,255,0.14)] transition hover:-translate-y-0.5 hover:bg-zinc-100"
              >
                <span>Join Portal</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
