import { useState, useEffect } from "react";
import { ECELL_DOMAINS } from "../utils/authStorage";
import {
  ArrowRightIcon,
  RocketIcon,
  ShieldCheckIcon,
  SparkIcon,
} from "./Icons";

const OFFICIAL_LINKS = [
  {
    label: "Official E-Cell SMVIT Website",
    detail: "ecellsmvit.in",
    href: "https://www.ecellsmvit.in",
  },
  {
    label: "Instagram",
    detail: "@ecellsmvit",
    href: "https://www.instagram.com/ecellsmvit",
  },
  {
    label: "LinkedIn",
    detail: "E-Cell Sir MVIT",
    href: "https://www.linkedin.com/company/e-cell-sirmvit",
  },
  {
    label: "X (Twitter)",
    detail: "@ecellsmvit",
    href: "https://twitter.com/ecellsmvit",
  },
];

function loadLocalNotes(emailKey) {
  if (!emailKey) return [];
  try {
    const raw = localStorage.getItem(`ecellNotes::${emailKey}`);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function DashboardPage({ user, onUpdateDomain, onNavigate }) {
  const emailKey = (user?.email || "").toLowerCase();
  const displayName = user?.name || user?.email || "Member";

  const [notes, setNotes] = useState(() => loadLocalNotes(emailKey));
  const [noteForm, setNoteForm] = useState({ title: "", summary: "" });
  const [contactForm, setContactForm] = useState({
    recipient: "ecellsmvit@gmail.com",
    subject: "",
    body: "",
  });

  useEffect(() => {
    if (!emailKey) return;
    localStorage.setItem(`ecellNotes::${emailKey}`, JSON.stringify(notes));
  }, [emailKey, notes]);

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const joinedLabel = user?.joinedAt
    ? new Date(user.joinedAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : null;

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!noteForm.title.trim() || !noteForm.summary.trim()) return;

    const next = {
      id: `${Date.now()}`,
      title: noteForm.title.trim(),
      summary: noteForm.summary.trim(),
      savedAt: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
      }),
    };
    setNotes((prev) => [next, ...prev]);
    setNoteForm({ title: "", summary: "" });
  };

  const handleDeleteNote = (id) => {
    setNotes((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEmailCompose = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      contactForm.subject.trim() || `Message from ${displayName} (${user?.domain || "E-Cell Portal"})`
    );
    const footerLine = `\n\n---\nFrom: ${displayName}${user?.email ? ` (${user.email})` : ""}\nPreferred Domain: ${user?.domain || "Tech"}`;
    const body = encodeURIComponent(`${contactForm.body.trim()}${footerLine}`);
    window.location.href = `mailto:${contactForm.recipient}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="relative flex-1 py-10 sm:py-14">
      <div className="hero-spotlight pointer-events-none absolute inset-x-0 top-0 h-96 opacity-70" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* ================= TOP WELCOME & MEMBER CARD ================= */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Welcome Overview */}
          <div className="card-surface flex flex-col justify-between rounded-3xl p-7 sm:p-8 lg:col-span-8">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono-code text-[11px] font-semibold text-emerald-300">
                  <ShieldCheckIcon className="h-3.5 w-3.5" />
                  <span>
                    {user?.provider === "google"
                      ? "SIGNED IN VIA GOOGLE OAUTH"
                      : "SIGNED IN VIA EMAIL"}
                  </span>
                </span>
                {joinedLabel && (
                  <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono-code text-[11px] text-zinc-400">
                    SESSION CREATED · {joinedLabel.toUpperCase()}
                  </span>
                )}
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Welcome,{" "}
                <span className="text-gradient-accent">{displayName}</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-400">
                You are authenticated in the E-Cell SMVIT member portal. Update
                your preferred functional domain, reach out to the E-Cell team
                directly, or draft venture ideas in your local scratchpad.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-white/[0.07] pt-6 sm:grid-cols-3 sm:gap-4">
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="font-mono-code text-[10px] tracking-wider text-zinc-500 uppercase">
                  Auth Method
                </div>
                <div className="mt-1 font-display text-base font-bold text-white">
                  {user?.provider === "google" ? "Google OAuth 2.0" : "Email & Password"}
                </div>
              </div>
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="font-mono-code text-[10px] tracking-wider text-zinc-500 uppercase">
                  Preferred Wing
                </div>
                <div className="mt-1 font-display text-base font-bold text-purple-300">
                  {user?.domain || "Tech"}
                </div>
              </div>
              <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4">
                <div className="font-mono-code text-[10px] tracking-wider text-zinc-500 uppercase">
                  Saved Drafts
                </div>
                <div className="mt-1 font-display text-base font-bold text-white">
                  {notes.length} {notes.length === 1 ? "Note" : "Notes"}
                </div>
              </div>
            </div>
          </div>

          {/* Profile Card */}
          <div className="relative overflow-hidden rounded-3xl border border-purple-500/30 bg-gradient-to-br from-[#17122a] via-[#0e0d18] to-[#09090f] p-7 shadow-[0_24px_70px_-25px_rgba(168,85,247,0.35)] lg:col-span-4">
            <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-purple-500/20 blur-2xl" />

            <div className="flex items-center justify-between">
              <span className="font-mono-code text-[10px] font-semibold tracking-[0.2em] text-purple-300 uppercase">
                MEMBER PROFILE
              </span>
              <SparkIcon className="h-4 w-4 text-purple-300" />
            </div>

            <div className="mt-6 flex items-center gap-3.5">
              {user?.photoURL ? (
                <img
                  src={user.photoURL}
                  alt={displayName}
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
                  {displayName}
                </div>
                {user?.email && (
                  <div className="truncate text-xs text-zinc-400">
                    {user.email}
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="dashboard-domain"
                className="font-mono-code text-[10px] tracking-[0.16em] text-zinc-400 uppercase"
              >
                Preferred E-Cell Wing
              </label>
              <select
                id="dashboard-domain"
                value={user?.domain || ECELL_DOMAINS[0]}
                onChange={(e) => onUpdateDomain(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-3 py-2 text-xs font-semibold text-zinc-100 outline-none transition focus:border-purple-400"
              >
                {ECELL_DOMAINS.map((domain) => (
                  <option key={domain} value={domain} className="bg-[#0d0d15]">
                    {domain}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="font-mono-code text-[11px] text-zinc-400">
                E-CELL · SMVIT
              </span>
              <button
                type="button"
                onClick={() => onNavigate("home")}
                className="inline-flex items-center gap-1 text-xs font-semibold text-purple-300 transition hover:text-white"
              >
                <span>Back to Home</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= WORKSPACE & OFFICIAL CONTACT ================= */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Official Contact & Channels */}
          <section className="card-surface flex flex-col justify-between rounded-3xl p-7 lg:col-span-7">
            <div>
              <span className="font-mono-code text-[11px] font-semibold tracking-[0.18em] text-purple-400 uppercase">
                Connect With E-Cell SMVIT
              </span>
              <h2 className="mt-1 font-display text-xl font-bold text-white">
                Send an Inquiry or Idea via Email
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Opens your default mail client addressed directly to E-Cell
                SMVIT&apos;s official inbox.
              </p>

              <form onSubmit={handleEmailCompose} className="mt-5 space-y-3.5">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-recipient"
                      className="mb-1 block text-[11px] font-medium text-zinc-300"
                    >
                      Official Inbox
                    </label>
                    <select
                      id="contact-recipient"
                      value={contactForm.recipient}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          recipient: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-white/12 bg-[#07070c] px-3 py-2 text-xs text-white outline-none focus:border-purple-500"
                    >
                      <option value="ecellsmvit@gmail.com">
                        General — ecellsmvit@gmail.com
                      </option>
                      <option value="connect.ecellsmvit@gmail.com">
                        Partnerships — connect.ecellsmvit@gmail.com
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1 block text-[11px] font-medium text-zinc-300"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      placeholder="Collaboration, startup idea, or query"
                      value={contactForm.subject}
                      onChange={(e) =>
                        setContactForm({
                          ...contactForm,
                          subject: e.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-white/12 bg-[#07070c] px-3 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-body"
                    className="mb-1 block text-[11px] font-medium text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-body"
                    rows={3}
                    placeholder="Write your message to the E-Cell SMVIT team..."
                    value={contactForm.body}
                    onChange={(e) =>
                      setContactForm({ ...contactForm, body: e.target.value })
                    }
                    className="w-full resize-none rounded-xl border border-white/12 bg-[#07070c] px-3 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-purple-500"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-xs font-bold text-zinc-950 transition hover:bg-zinc-200"
                >
                  <span>Compose in Email Client</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>

            {/* Official External Directory */}
            <div className="mt-8 border-t border-white/[0.07] pt-6">
              <div className="font-mono-code text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                Official E-Cell SMVIT Directory
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {OFFICIAL_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 transition hover:border-purple-500/35 hover:bg-purple-500/[0.06]"
                  >
                    <div>
                      <div className="text-xs font-semibold text-zinc-100">
                        {item.label}
                      </div>
                      <div className="text-[11px] text-zinc-500">
                        {item.detail}
                      </div>
                    </div>
                    <span className="text-xs text-purple-300">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          {/* Local Idea Scratchpad */}
          <section className="card-surface flex flex-col justify-between rounded-3xl p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] font-semibold tracking-[0.18em] text-purple-400 uppercase">
                  Local Browser Scratchpad
                </span>
                <RocketIcon className="h-4 w-4 text-purple-300" />
              </div>
              <h2 className="mt-1 font-display text-xl font-bold text-white">
                Venture &amp; Project Drafts
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                Jot down startup ideas or problem statements. Stored privately in
                your browser&apos;s local storage for this account.
              </p>

              <form onSubmit={handleAddNote} className="mt-5 space-y-3.5">
                <div>
                  <label
                    htmlFor="note-title"
                    className="mb-1 block text-[11px] font-medium text-zinc-300"
                  >
                    Idea Title
                  </label>
                  <input
                    id="note-title"
                    type="text"
                    placeholder="Working title of your startup or project"
                    value={noteForm.title}
                    onChange={(e) =>
                      setNoteForm({ ...noteForm, title: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/12 bg-[#07070c] px-3 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="note-summary"
                    className="mb-1 block text-[11px] font-medium text-zinc-300"
                  >
                    Problem &amp; Solution Notes
                  </label>
                  <textarea
                    id="note-summary"
                    rows={3}
                    placeholder="Describe the problem, target user, or MVP scope..."
                    value={noteForm.summary}
                    onChange={(e) =>
                      setNoteForm({ ...noteForm, summary: e.target.value })
                    }
                    className="w-full resize-none rounded-xl border border-white/12 bg-[#07070c] px-3 py-2 text-xs text-white placeholder-zinc-600 outline-none focus:border-purple-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl border border-purple-500/35 bg-purple-500/15 py-2.5 text-xs font-bold text-purple-100 transition hover:bg-purple-500/25"
                >
                  Save Draft Locally
                </button>
              </form>
            </div>

            <div className="mt-7 border-t border-white/[0.07] pt-5">
              <div className="font-mono-code text-[10px] tracking-[0.16em] text-zinc-500 uppercase">
                Saved Drafts ({notes.length})
              </div>

              {notes.length === 0 ? (
                <p className="mt-2.5 text-xs text-zinc-500">
                  No drafts saved yet.
                </p>
              ) : (
                <ul className="mt-3 max-h-48 space-y-2.5 overflow-y-auto pr-1">
                  {notes.map((note) => (
                    <li
                      key={note.id}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-white">
                          {note.title}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono-code text-[10px] text-zinc-500">
                            {note.savedAt}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleDeleteNote(note.id)}
                            className="text-[11px] text-zinc-500 transition hover:text-rose-300"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">
                        {note.summary}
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
