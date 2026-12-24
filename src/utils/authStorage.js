const ACTIVE_USER_KEY = "ecellUser";
const LOGGED_IN_KEY = "ecellLoggedIn";
const REGISTRY_KEY = "ecellUsersRegistry";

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

export function generateMemberId(email = "") {
  const normalized = email.trim().toLowerCase() || "member";
  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  const code = String((hash % 9000) + 1000);
  return `EC-26-${code}`;
}

export function loadUsersRegistry() {
  const registry = safeParse(localStorage.getItem(REGISTRY_KEY), {});

  // Transparently migrate legacy single-user entry if present
  const legacy = safeParse(localStorage.getItem(ACTIVE_USER_KEY), null);
  if (legacy?.email) {
    const emailKey = legacy.email.trim().toLowerCase();
    if (!registry[emailKey]) {
      registry[emailKey] = {
        name: legacy.name || "Member",
        email: emailKey,
        passwordHash: legacy.passwordHash || null,
        legacyPassword: legacy.password || "",
        provider: legacy.provider || (legacy.password ? "credentials" : "google"),
        track: legacy.track || "Technical & Product",
        photoURL: legacy.photoURL || "",
        memberId: legacy.memberId || generateMemberId(emailKey),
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
    memberId: profile.memberId || existing.memberId || generateMemberId(emailKey),
    track: profile.track || existing.track || "Technical & Product",
    joinedAt: existing.joinedAt || profile.joinedAt || new Date().toISOString(),
  };

  // Never persist raw plaintext passwords in new records
  delete merged.password;
  delete merged.legacyPassword;

  registry[emailKey] = merged;
  localStorage.setItem(REGISTRY_KEY, JSON.stringify(registry));
  return merged;
}

export function setActiveSession(profile) {
  const sessionProfile = {
    name: profile.name || "Member",
    email: profile.email,
    provider: profile.provider || "credentials",
    track: profile.track || "Technical & Product",
    photoURL: profile.photoURL || "",
    memberId: profile.memberId || generateMemberId(profile.email),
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
    ...user,
    name: user.name || "Member",
    track: user.track || "Technical & Product",
    provider: user.provider || "credentials",
    memberId: user.memberId || generateMemberId(user.email || user.name),
  };
}

export function updateActiveUserTrack(newTrack) {
  const current = getActiveSession();
  if (!current) return null;
  const updated = { ...current, track: newTrack };
  localStorage.setItem(ACTIVE_USER_KEY, JSON.stringify(updated));
  if (current.email) {
    saveUserToRegistry(updated);
  }
  return updated;
}

export function clearActiveSession() {
  localStorage.removeItem(LOGGED_IN_KEY);
}
