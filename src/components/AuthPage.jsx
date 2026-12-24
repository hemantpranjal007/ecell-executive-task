import { useState } from "react";
import ecellLogo from "../assets/ecell-logo.webp";
import {
  ArrowLeftIcon,
  CheckIcon,
  EyeIcon,
  GoogleIcon,
  ShieldCheckIcon,
  SpinnerIcon,
} from "./Icons";

const TRACK_OPTIONS = [
  "Technical & Product",
  "Venture Strategy",
  "Design & Media",
  "Operations & Growth",
];

function evaluatePasswordStrength(password) {
  if (!password) return { score: 0, label: "" };
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1;

  const labels = ["Weak", "Fair", "Good", "Strong"];
  return {
    score: Math.max(1, score),
    label: labels[Math.max(0, score - 1)],
  };
}

export default function AuthPage({
  isSignup,
  form,
  setForm,
  feedback,
  isSubmitting,
  onSubmit,
  onGoogleLogin,
  onSwitchMode,
  onGoHome,
}) {
  const [showPassword, setShowPassword] = useState(false);
  const strength = evaluatePasswordStrength(form.password);

  return (
    <div className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#060609] lg:grid lg:grid-cols-12">
      <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* ================= LEFT BRAND PANEL (DESKTOP) ================= */}
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-white/[0.07] bg-[#090910]/90 p-12 lg:col-span-5 lg:flex xl:p-16">
        <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-purple-600/18 blur-3xl" />
        <div className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-fuchsia-600/10 blur-3xl" />

        {/* Brand Header */}
        <div className="relative z-10">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-3 text-left transition hover:opacity-90"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] p-2">
              <img
                src={ecellLogo}
                alt="E-Cell SMVIT"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="font-display text-base font-bold tracking-wider text-white">
                E-CELL <span className="text-purple-400">SMVIT</span>
              </div>
              <div className="font-mono-code text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                Bengaluru • Member Portal
              </div>
            </div>
          </button>

          <div className="mt-14">
            <span className="font-mono-code text-xs font-semibold tracking-[0.2em] text-purple-400 uppercase">
              Founder Infrastructure
            </span>
            <h2 className="mt-3 font-display text-3xl leading-tight font-extrabold tracking-tight text-white xl:text-4xl">
              Where campus builders ship real ventures.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Sign in to access your digital member pass, register for upcoming
              build sprints, and submit venture proposals directly to the executive
              board.
            </p>
          </div>

          <ul className="mt-10 space-y-4">
            {[
              {
                title: "Verified Digital Member Pass",
                desc: "Instant cohort identity across technical and venture verticals.",
              },
              {
                title: "One-Click Sprint & Pitch Tank RSVPs",
                desc: "Reserve slots for hackathons, Demo Days, and mentor clinics.",
              },
              {
                title: "Direct Venture Idea Evaluation",
                desc: "Submit problem statements for incubation & technical review.",
              },
            ].map((item) => (
              <li
                key={item.title}
                className="flex items-start gap-3.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-purple-400/40 bg-purple-500/15 text-purple-300">
                  <CheckIcon className="h-3 w-3" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-zinc-100">
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-400">{item.desc}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Security Note */}
        <div className="relative z-10 flex items-center gap-2.5 border-t border-white/[0.07] pt-6 text-xs text-zinc-500">
          <ShieldCheckIcon className="h-4 w-4 shrink-0 text-purple-400" />
          <span>Firebase OAuth 2.0 &amp; SHA-256 hashed local credential vault</span>
        </div>
      </aside>

      {/* ================= RIGHT AUTH CARD ================= */}
      <main className="relative z-10 flex items-center justify-center px-5 py-10 sm:px-8 lg:col-span-7">
        <div className="w-full max-w-[460px]">
          {/* Back link */}
          <button
            type="button"
            onClick={onGoHome}
            className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-zinc-400 transition hover:text-white"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <div className="rounded-3xl border border-white/[0.09] bg-[#0d0d15]/90 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-2xl sm:p-9">
            {/* Mobile Brand Header */}
            <div className="mb-6 flex items-center gap-3 lg:hidden">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] p-1.5">
                <img
                  src={ecellLogo}
                  alt="E-Cell SMVIT"
                  className="h-full w-full object-contain"
                />
              </div>
              <span className="font-display text-sm font-bold tracking-wider text-white">
                E-CELL <span className="text-purple-400">SMVIT</span>
              </span>
            </div>

            {/* Segmented Mode Switcher */}
            <div className="mb-7 grid grid-cols-2 rounded-xl border border-white/[0.08] bg-[#07070c] p-1">
              <button
                type="button"
                onClick={() => isSignup && onSwitchMode("login")}
                className={`rounded-lg py-2 text-xs font-semibold transition ${
                  !isSignup
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => !isSignup && onSwitchMode("signup")}
                className={`rounded-lg py-2 text-xs font-semibold transition ${
                  isSignup
                    ? "bg-white text-zinc-950 shadow-sm"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Create Account
              </button>
            </div>

            {/* Heading */}
            <div>
              <span className="font-mono-code text-[11px] font-semibold tracking-[0.2em] text-purple-400 uppercase">
                {isSignup ? "Cohort Onboarding" : "Member Access"}
              </span>
              <h1 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-white">
                {isSignup ? "Join E-Cell SMVIT." : "Welcome back."}
              </h1>
              <p className="mt-1.5 text-sm text-zinc-400">
                {isSignup
                  ? "Create your portal identity to unlock sprints and venture tools."
                  : "Authenticate to continue to your E-Cell member dashboard."}
              </p>
            </div>

            {/* Google OAuth CTA */}
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onGoogleLogin}
              className="mt-6 flex w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white px-4 py-3 text-sm font-semibold text-zinc-950 shadow-sm transition hover:-translate-y-0.5 hover:bg-zinc-100 disabled:pointer-events-none disabled:opacity-60"
            >
              {isSubmitting ? (
                <SpinnerIcon className="h-4 w-4 text-zinc-800" />
              ) : (
                <GoogleIcon className="h-4 w-4" />
              )}
              <span>
                {isSignup ? "Sign up with Google" : "Continue with Google"}
              </span>
            </button>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-white/[0.08]" />
              <span className="font-mono-code text-[10px] tracking-[0.18em] text-zinc-500 uppercase">
                or with email
              </span>
              <div className="h-px flex-1 bg-white/[0.08]" />
            </div>

            {/* Email/Password Form */}
            <form onSubmit={onSubmit} className="space-y-4" noValidate>
              {isSignup && (
                <>
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
                      Full Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Aarav Sharma"
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/12 bg-[#08080e] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-purple-500 focus:ring-3 focus:ring-purple-500/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="auth-track"
                      className="mb-1.5 block text-xs font-medium text-zinc-300"
                    >
                      Primary Wing / Interest
                    </label>
                    <select
                      id="auth-track"
                      value={form.track}
                      onChange={(e) =>
                        setForm({ ...form, track: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/12 bg-[#08080e] px-3.5 py-2.5 text-sm text-white outline-none transition focus:border-purple-500 focus:ring-3 focus:ring-purple-500/15"
                    >
                      {TRACK_OPTIONS.map((track) => (
                        <option key={track} value={track} className="bg-[#0d0d15]">
                          {track}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div>
                <label
                  htmlFor="auth-email"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Email Address
                </label>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@sirmvit.edu"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-white/12 bg-[#08080e] px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-purple-500 focus:ring-3 focus:ring-purple-500/15"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-password"
                  className="mb-1.5 block text-xs font-medium text-zinc-300"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="auth-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    placeholder={
                      isSignup ? "Minimum 6 characters" : "Enter your password"
                    }
                    value={form.password}
                    onChange={(e) =>
                      setForm({ ...form, password: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/12 bg-[#08080e] py-2.5 pr-10 pl-3.5 text-sm text-white placeholder-zinc-600 outline-none transition focus:border-purple-500 focus:ring-3 focus:ring-purple-500/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-zinc-500 transition hover:text-zinc-200"
                  >
                    <EyeIcon off={showPassword} className="h-4 w-4" />
                  </button>
                </div>

                {/* Live Password Strength Meter on Signup */}
                {isSignup && form.password.length > 0 && (
                  <div className="mt-2">
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4].map((bar) => (
                        <div
                          key={bar}
                          className={`h-1 flex-1 rounded-full transition-colors ${
                            strength.score >= bar
                              ? strength.score <= 1
                                ? "bg-rose-500"
                                : strength.score === 2
                                  ? "bg-amber-400"
                                  : "bg-emerald-400"
                              : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="mt-1 text-right font-mono-code text-[10px] text-zinc-400">
                      Strength: {strength.label}
                    </p>
                  </div>
                )}
              </div>

              {/* Semantic Status Alert */}
              {feedback?.text && (
                <div
                  role="alert"
                  className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
                    feedback.type === "error"
                      ? "border-rose-500/35 bg-rose-500/10 text-rose-200"
                      : "border-emerald-500/35 bg-emerald-500/10 text-emerald-200"
                  }`}
                >
                  {feedback.text}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-3 text-sm font-bold text-white shadow-[0_10px_28px_-6px_rgba(168,85,247,0.45)] transition hover:-translate-y-0.5 hover:from-purple-500 hover:to-fuchsia-500 disabled:pointer-events-none disabled:opacity-60"
              >
                {isSubmitting && <SpinnerIcon className="h-4 w-4" />}
                <span>{isSignup ? "Create Member Account" : "Sign In to Portal"}</span>
              </button>
            </form>

            {/* Footer Switch */}
            <p className="mt-6 text-center text-xs text-zinc-400">
              {isSignup ? "Already registered with E-Cell?" : "New to E-Cell SMVIT?"}{" "}
              <button
                type="button"
                onClick={() => onSwitchMode(isSignup ? "login" : "signup")}
                className="font-semibold text-purple-300 transition hover:text-purple-200 hover:underline"
              >
                {isSignup ? "Sign in instead" : "Create an account"}
              </button>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
