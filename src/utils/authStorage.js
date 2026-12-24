const ACTIVE_USER_KEY = "ecellUser";
const LOGGED_IN_KEY = "ecellLoggedIn";
const REGISTRY_KEY = "ecellUsersRegistry";

export const ECELL_DOMAINS = [
  "Tech",
  "Corporate Relations",
  "Operations",
  "Events & Marketing",
  "Design & Media",
];

function normalizeDomain(domain) {
  return ECELL_DOMAINS.includes(domain) ? domain : ECELL_DOMAINS[0];
}

function safeParse(json, fallback) {
  if (!json) return fallback;
  try {
    return JSON.parse(json) ?? fallback;
  } catch {
    return fallback;
  }
}

export async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(`ecell-smvit::${password}`);
  const buffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function loadUsersRegistry() {
  const registry = safeParse(localStorage.getItem(REGISTRY_KEY), {});

  const legacy = safeParse(localStorage.getItem(ACTIVE_USER_KEY), null);
  if (legacy?.email) {
    const emailKey = legacy.email.trim().toLowerCase();
    if (!registry[emailKey]) {
      registry[emailKey] = {
        name: legacy.name || "",
        email: emailKey,
        passwordHash: legacy.passwordHash || null,
        legacyPassword: legacy.password || "",
        provider: legacy.provider || (legacy.password ? "credentials" : "google"),
        domain: normalizeDomain(legacy.domain || legacy.track),
        photoURL: legacy.photoURL || "",
        joinedAt: legacy.joinedAt || new Date().toISOString(),
      };
      localStorage.setItem(REGISTRY_KEY, JSON.stringify(registry));
    }
  }

  return registry;
}

export function saveUserToRegistry(profile) {
  const registry = loadUsersRegistry();
  const emailKey = profile.email.trim().toLowerCase();
  const existing = registry[emailKey] || {};

  const merged = {
    ...existing,
    ...profile,
    email: emailKey,
    domain: normalizeDomain(profile.domain ?? existing.domain),
    joinedAt: existing.joinedAt || profile.joinedAt || new Date().toISOString(),
  };

  delete merged.password;
  delete merged.legacyPassword;
  delete merged.memberId;
  delete merged.track;

  registry[emailKey] = merged;
  localStorage.setItem(REGISTRY_KEY, JSON.stringify(registry));
  return merged;
}

export function setActiveSession(profile) {
  const sessionProfile = {
    name: profile.name || "",
    email: profile.email || "",
    provider: profile.provider || "credentials",
    domain: normalizeDomain(profile.domain),
    photoURL: profile.photoURL || "",
    joinedAt: profile.joinedAt || new Date().toISOString(),
  };
  localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(sessionProfile));
  localStorage.setItem(LOGGED_IN_KEY, "true");
  return sessionProfile;
}

export function getActiveSession() {
  const isLogged = localStorage.getItem(LOGGED_IN_KEY) === "true";
  if (!isLogged) return null;
  const user = safeParse(localStorage.getItem(ACTIVE_USER_KEY), null);
  if (!user) return null;
  return {
    name: user.name || "",
    email: user.email || "",
    provider: user.provider || "credentials",
    domain: normalizeDomain(user.domain || user.track),
    photoURL: user.photoURL || "",
    joinedAt: user.joinedAt || null,
  };
}

export function updateActiveUserDomain(newDomain) {
  const current = getActiveSession();
  if (!current) return null;
  const updated = { ...current, domain: normalizeDomain(newDomain) };
  localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(updated));
  if (current.email) {
    saveUserToRegistry(updated);
  }
  return updated;
}

export function clearActiveSession() {
  localStorage.removeItem(LOGGED_IN_KEY);
}
