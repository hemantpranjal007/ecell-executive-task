import { useState, useEffect } from "react";
import {
  ArrowRightIcon,
  CheckIcon,
  RocketIcon,
  ShieldCheckIcon,
  SparkIcon,
} from "./Icons";

const TRACKS = [
  "Technical & Product",
  "Venture Strategy",
  "Design & Media",
  "Operations & Growth",
];

const PORTAL_EVENTS = [
  {
    id: "pitch-tank-26",
    code: "EVT-01",
    title: "Campus Pitch Tank '26",
    meta: "Main Auditorium • Seed Jury Panel",
    tag: "Flagship",
  },
  {
    id: "zero-to-mvp",
    code: "EVT-02",
    title: "48-Hour Zero-to-MVP Sprint",
    meta: "Tech & Product Wing • Hybrid Build",
    tag: "Technical",
  },
  {
    id: "founder-fireside",
    code: "EVT-03",
    title: "Bengaluru Founder Fireside",
    meta: "Seminar Hall B • Closed-Door Q&A",
    tag: "Network",
  },
];

const CHECKLIST_ITEMS = [
  { id: "auth", label: "Authenticate E-Cell SMVIT member identity" },
  { id: "wing", label: "Confirm primary execution wing & vertical" },
  { id: "rsvp", label: "RSVP for at least one upcoming cohort sprint" },
  { id: "pitch", label: "Log a venture concept or technical build idea" },
];

function loadPortalState(emailKey) {
  const storageKey = `ecellPortalState::${emailKey}`;
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) {
      return {
        rsvps: ["zero-to-mvp"],
        checked: ["auth"],
        pitches: [],
      };
    }
    const parsed = JSON.parse(raw);
    return {
      rsvps: Array.isArray(parsed.rsvps) ? parsed.rsvps : [],
      checked: Array.isArray(parsed.checked) ? parsed.checked : ["auth"],
      pitches: Array.isArray(parsed.pitches) ? parsed.pitches : [],
    };
  } catch {
    return { rsvps: [], checked: ["auth"], pitches: [] };
  }
}

export default function DashboardPage({ user, onUpdateTrack, onNavigate }) {
  const emailKey = (user?.email || user?.name || "member").toLowerCase();
  const [portalState, setPortalState] = useState(() => loadPortalState(emailKey));
  const [pitchForm, setPitchForm] = useState({
    title: "",
    stage: "Prototype",
    thesis: "",
  });
  const [pitchNotice, setPitchNotice] = useState("");

  useEffect(() => {
    localStorage.setItem(
      `ecellPortalState::${emailKey}`,
      JSON.stringify(portalState)
    );
  }, [emailKey, portalState]);

  const initials = (user?.name || "Member")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const toggleRsvp = (eventId) => {
    setPortalState((prev) => {
      const exists = prev.rsvps.includes(eventId);
      const nextRsvps = exists
        ? prev.rsvps.filter((id) => id !== eventId)
        : [...prev.rsvps, eventId];
      const nextChecked =
        nextRsvps.length > 0 && !prev.checked.includes("rsvp")
          ? [...prev.checked, "rsvp"]
          : prev.checked;
      return { ...prev, rsvps: nextRsvps, checked: nextChecked };
    });
  };

  const toggleChecklist = (itemId) => {
    if (itemId === "auth") return; // Always verified once logged in
    setPortalState((prev) => {
      const exists = prev.checked.includes(itemId);
      return {
        ...prev,
        checked: exists
          ? prev.checked.filter((id) => id !== itemId)
          : [...prev.checked, itemId],
      };
    });
  };

  const handleTrackChange = (newTrack) => {
    onUpdateTrack(newTrack);
    setPortalState((prev) => ({
      ...prev,
      checked: prev.checked.includes("wing")
        ? prev.checked
        : [...prev.checked, "wing"],
    }));
  };

  const handlePitchSubmit = (e) => {
    e.preventDefault();
    if (!pitchForm.title.trim() || !pitchForm.thesis.trim()) {
      setPitchNotice("Enter both a venture title and a one-line thesis.");
      return;
    }

    const entry = {
      id: `VNT-${Date.now().toString().slice(-4)}`,
      title: pitchForm.title.trim(),
      stage: pitchForm.stage,
      thesis: pitchForm.thesis.trim(),
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      }),
    };

    setPortalState((prev) => ({
      ...prev,
      pitches: [entry, ...prev.pitches],
      checked: prev.checked.includes("pitch")
        ? prev.checked
        : [...prev.checked, "pitch"],
    }));
    setPitchForm({ title: "", stage: "Prototype", thesis: "" });
    setPitchNotice("Submitted to E-Cell Executive Review queue.");
    setTimeout(() => setPitchNotice(""), 3000);
  };

  const completionPct = Math.round(
    (portalState.checked.length / CHECKLIST_ITEMS.length) * 100
  );

  return (
    <main className="relative flex-1 py-10 sm:py-14">
      <div className="hero-spotlight pointer-events-none absolute inset-x-0 top-0 h-96 opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ================= TOP WELCOME & DIGITAL PASS ================= */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Welcome + Stats */}
          <div className="card-surface flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-code text-[11px] font-semibold text-emerald-300">
                  <ShieldCheckIcon className="h-3.5 w-3.5" />
                  <span>
                    {user?.provider === "google"
                      ? "GOOGLE OAUTH VERIFIED"
                      : "MEMBER SESSION ACTIVE"}
                  </span>
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-code text-[11px] text-zinc-400">
                  {user?.memberId || "EC-26-1042"}
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Welcome back,{" "}
                <span className="text-gradient-accent">
                  {user?.name || "Member"}
                </span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
                Manage your cohort RSVPs, track onboarding readiness, and submit
                venture proposals directly to the E-Cell SMVIT executive team.
              </p>
            </div>

            {/* Quick Telemetry Row */}
            <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/[0.07] pt-6 sm:gap-4">
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="font-mono-code text-[10px] tracking-wider text-zinc-500 uppercase">
                  Readiness
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-white">
                  {completionPct}%
                </div>
              </div>
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="font-mono-code text-[10px] tracking-wider text-zinc-500 uppercase">
                  Active RSVPs
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-purple-300">
                  {portalState.rsvps.length}
                </div>
              </div>
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="font-mono-code text-[10px] tracking-wider text-zinc-500 uppercase">
                  Venture Logs
                </div>
                <div className="mt-1 font-display text-2xl font-bold text-white">
                  {portalState.pitches.length}
                </div>
              </div>
            </div>
          </div>

          {/* Digital Member Pass Card */}
          <div className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-br from-[#17122a] via-[#0e0d18] to-[#09090f] p-7 shadow-[0_24px_70px_-25px_rgba(168,85,247,0.35)] lg:col-span-4">
            <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-purple-500/20 blur-2xl" />

            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[10px] font-semibold tracking-[0.2em] text-purple-300 uppercase">
                E-CELL DIGITAL PASS
              </span>
              <SparkIcon className="h-4 w-4 text-purple-300" />
            </div>

            <div className="mt-6 flex items-center gap-3.5">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="h-13 w-13 rounded-2xl border border-white/15 object-cover"
                />
              ) : (
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-purple-400/35 bg-purple-500/20 font-display text-lg font-bold text-white">
                  {initials}
                </div>
              )}
              <div className="min-w-0">
                <div className="truncate font-display text-lg font-bold text-white">
                  {user?.name || "Member"}
                </div>
                <div className="truncate text-xs text-zinc-400">
                  {user?.email || "verified-member@sirmvit.edu"}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="dashboard-track"
                className="font-mono-code text-[10px] tracking-[0.16em] text-zinc-400 uppercase"
              >
                Assigned Vertical
              </label>
              <select
                id="dashboard-track"
                value={user?.track || "Technical & Product"}
                onChange={(e) => handleTrackChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-3 py-2 text-xs font-semibold text-zinc-100 outline-none transition focus:border-purple-400"
              >
                {TRACKS.map((t) => (
                  <option key={t} value={t} className="bg-[#0d0d15]">
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 font-mono-code text-[11px] text-zinc-400">
              <span>COHORT 2026</span>
              <span className="text-purple-300">
                {user?.memberId || "EC-26-1042"}
              </span>
            </div>
          </div>
        </div>

        {/* ================= MAIN WORKSPACE GRID ================= */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Upcoming Sprints & RSVPs */}
          <section className="card-surface rounded-3xl p-7 lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="font-mono-code text-[11px] font-semibold tracking-[0.18em] text-purple-400 uppercase">
                  Cohort Calendar
                </span>
                <h2 className="mt-1 font-display text-xl font-bold text-white">
                  Active Sprints &amp; Sessions
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition hover:text-white"
              >
                <span>Explore all</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 space-y-3.5">
              {PORTAL_EVENTS.map((evt) => {
                const isRegistered = portalState.rsvps.includes(evt.id);
                return (
                  <div
                    key={evt.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition hover:border-white/15 sm:flex-row sm:items-center sm:p-5"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono-code text-[11px] text-zinc-500">
                          {evt.code}
                        </span>
                        <span className="rounded-md border border-purple-500/25 bg-purple-500/10 px-2 py-0.5 font-mono-code text-[10px] text-purple-300">
                          {evt.tag}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-bold text-white">
                        {evt.title}
                      </h3>
                      <p className="mt-0.5 text-xs text-zinc-400">{evt.meta}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleRsvp(evt.id)}
                      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
                        isRegistered
                          ? "border border-emerald-500/35 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/25"
                          : "bg-white text-zinc-950 hover:bg-zinc-200"
                      }`}
                    >
                      {isRegistered ? (
                        <>
                          <CheckIcon className="h-3.5 w-3.5" />
                          <span>Registered</span>
                        </>
                      ) : (
                        <span>Reserve Slot</span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Onboarding Checklist */}
            <div className="mt-8 border-t border-white/[0.07] pt-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-white">
                  Member Onboarding Checklist
                </h3>
                <span className="font-mono-code text-xs text-purple-300">
                  {portalState.checked.length}/{CHECKLIST_ITEMS.length} COMPLETE
                </span>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-400 transition-all duration-300"
                  style={{ width: `${completionPct}%` }}
                />
              </div>

              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {CHECKLIST_ITEMS.map((item) => {
                  const done = portalState.checked.includes(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleChecklist(item.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl border p-3 text-left text-xs transition ${
                          done
                            ? "border-purple-500/30 bg-purple-500/[0.08] text-zinc-200"
                            : "border-white/[0.06] bg-white/[0.015] text-zinc-400 hover:border-white/15"
                        }`}
                      >
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-md border ${
                            done
                              ? "border-purple-400 bg-purple-500 text-white"
                              : "border-white/20"
                          }`}
                        >
                          {done && <CheckIcon className="h-3 w-3" />}
                        </span>
                        <span className={done ? "line-through opacity-80" : ""}>
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>

          {/* Venture Idea Quick-Pitch Panel */}
          <section className="card-surface flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] font-semibold tracking-[0.18em] text-purple-400 uppercase">
                  Incubation Desk
                </span>
                <RocketIcon className="h-4 w-4 text-purple-300" />
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-white">
                Submit a Venture Concept
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Log a startup thesis or technical project for mentorship pairing
                and Pitch Tank shortlisting.
              </p>

              <form onSubmit={handlePitchSubmit} className="mt-5 space-y-3.5">
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="col-span-2">
                    <label
                      htmlFor="pitch-title"
                      className="mb-1 block text-[11px] font-medium text-zinc-300"
                    >
                      Venture / Project Name
                    </label>
                    <input
                      id="pitch-title"
                      type="text"
                      placeholder="e.g. CampusPay"
                      value={pitchForm.title}
                      onChange={(e) =>
                        setPitchForm({ ...pitchForm, title: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/12 bg-[#07070c] px-3 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-purple-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="pitch-stage"
                      className="mb-1 block text-[11px] font-medium text-zinc-300"
                    >
                      Stage
                    </label>
                    <select
                      id="pitch-stage"
                      value={pitchForm.stage}
                      onChange={(e) =>
                        setPitchForm({ ...pitchForm, stage: e.target.value })
                      }
                      className="w-full rounded-xl border border-white/12 bg-[#07070c] px-2.5 py-2 text-xs text-white outline-none focus:border-purple-500"
                    >
                      <option value="Idea">Idea</option>
                      <option value="Prototype">Prototype</option>
                      <option value="Live MVP">Live MVP</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pitch-thesis"
                    className="mb-1 block text-[11px] font-medium text-zinc-300"
                  >
                    One-Line Problem &amp; Solution Thesis
                  </label>
                  <textarea
                    id="pitch-thesis"
                    rows={3}
                    placeholder="What problem are you solving and who is the first user?"
                    value={pitchForm.thesis}
                    onChange={(e) =>
                      setPitchForm({ ...pitchForm, thesis: e.target.value })
                    }
                    className="w-full resize-none rounded-xl border border-white/12 bg-[#07070c] px-3 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-purple-500"
                  />
                </div>

                {pitchNotice && (
                  <p className="rounded-lg border border-purple-500/30 bg-purple-500/10 px-3 py-2 text-xs text-purple-200">
                    {pitchNotice}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-white py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200"
                >
                  Submit for Executive Review →
                </button>
              </form>
            </div>

            {/* Logged Ventures List */}
            <div className="mt-7 border-t border-white/[0.07] pt-5">
              <div className="font-mono-code text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                Your Submitted Concepts ({portalState.pitches.length})
              </div>

              {portalState.pitches.length === 0 ? (
                <p className="mt-2.5 text-xs text-zinc-500">
                  No concepts submitted yet. Your logged venture ideas will appear
                  here with their review status.
                </p>
              ) : (
                <ul className="mt-3 max-h-48 space-y-2.5 overflow-y-auto pr-1">
                  {portalState.pitches.map((pitch) => (
                    <li
                      key={pitch.id}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">
                          {pitch.title}
                        </span>
                        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono-code text-[9px] text-amber-300">
                          {pitch.stage.toUpperCase()} • IN REVIEW
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                        {pitch.thesis}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
