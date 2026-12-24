import { useState, useEffect, useCallback } from "react";
import {
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  getAdditionalUserInfo,
} from "firebase/auth";
import { auth, googleProvider } from "./firebase";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./components/LandingPage";
import AuthPage from "./components/AuthPage";
import DashboardPage from "./components/DashboardPage";
import {
  clearActiveSession,
  getActiveSession,
  hashPassword,
  loadUsersRegistry,
  saveUserToRegistry,
  setActiveSession,
  updateActiveUserTrack,
} from "./utils/authStorage";

const VALID_PAGES = new Set(["home", "login", "signup", "dashboard"]);

function resolvePageFromHash() {
  const raw = window.location.hash.replace("#", "").trim().toLowerCase();
  return VALID_PAGES.has(raw) ? raw : "home";
}

function formatGoogleError(error) {
  const code = error?.code || "";
  if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
    return "Google sign-in window was closed before completing.";
  }
  if (code === "auth/unauthorized-domain") {
    return "This domain is not authorized in Firebase Console yet.";
  }
  if (code === "auth/network-request-failed") {
    return "Network error while contacting Google. Check your connection.";
  }
  return "Google sign-in could not be completed. Please try again.";
}

export default function App() {
  const [user, setUser] = useState(() => getActiveSession());
  const [page, setPage] = useState(() => resolvePageFromHash());
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    track: "Technical & Product",
  });
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isLoggedIn = Boolean(user);
  const activePage = page === "dashboard" && !isLoggedIn ? "login" : page;

  const navigate = useCallback((nextPage) => {
    const safePage = VALID_PAGES.has(nextPage) ? nextPage : "home";
    setFeedback({ type: "", text: "" });
    setPage(safePage);
    if (window.location.hash !== `#${safePage}`) {
      window.location.hash = safePage;
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Two-way browser hash synchronization (supports Back / Forward buttons)
  useEffect(() => {
    const onHashChange = () => {
      const target = resolvePageFromHash();
      setPage(target);
      setFeedback({ type: "", text: "" });
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Keep URL hash aligned when unauthenticated #dashboard resolves to #login
  useEffect(() => {
    if (window.location.hash !== `#${activePage}`) {
      window.location.hash = activePage;
    }
  }, [activePage]);

  // Handle mobile Firebase OAuth redirect callback
  useEffect(() => {
    let active = true;

    const processRedirect = async () => {
      const googleAuthMode = localStorage.getItem("googleAuthMode");
      if (!googleAuthMode) return;

      setIsSubmitting(true);
      try {
        const result = await getRedirectResult(auth);
        if (!active) return;

        const firebaseUser = result?.user || auth.currentUser;
        if (!firebaseUser) {
          setIsSubmitting(false);
          return;
        }

        localStorage.removeItem("googleAuthMode");

        const additionalInfo = result ? getAdditionalUserInfo(result) : null;
        const registry = loadUsersRegistry();
        const emailKey = (firebaseUser.email || "").toLowerCase();
        const existsLocally = Boolean(registry[emailKey]);
        const isNewFirebaseUser =
          additionalInfo?.isNewUser ??
          firebaseUser.metadata.creationTime === firebaseUser.metadata.lastSignInTime;

        if (googleAuthMode === "login" && isNewFirebaseUser && !existsLocally) {
          await auth.signOut();
          setFeedback({
            type: "error",
            text: "No E-Cell member account found for that Google email. Create an account first.",
          });
          navigate("signup");
          setIsSubmitting(false);
          return;
        }

        const storedProfile = saveUserToRegistry({
          name: firebaseUser.displayName || "E-Cell Member",
          email: firebaseUser.email,
          provider: "google",
          photoURL: firebaseUser.photoURL || "",
        });
        const sessionUser = setActiveSession(storedProfile);
        setUser(sessionUser);

        setFeedback({
          type: "success",
          text:
            googleAuthMode === "signup"
              ? "Member account created via Google!"
              : "Authenticated with Google!",
        });
        setTimeout(() => {
          navigate("dashboard");
          setIsSubmitting(false);
        }, 450);
      } catch (error) {
        console.error("Google redirect error:", error);
        if (active) {
          setFeedback({ type: "error", text: formatGoogleError(error) });
          setIsSubmitting(false);
        }
      }
    };

    processRedirect();
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleGoogleLogin = async () => {
    const isSignupMode = activePage === "signup";
    setFeedback({ type: "", text: "" });
    setIsSubmitting(true);

    try {
      if (window.innerWidth <= 768) {
        localStorage.setItem("googleAuthMode", isSignupMode ? "signup" : "login");
        await signInWithRedirect(auth, googleProvider);
        return;
      }

      const result = await signInWithPopup(auth, googleProvider);
      const firebaseUser = result.user;
      const additionalInfo = getAdditionalUserInfo(result);
      const registry = loadUsersRegistry();
      const emailKey = (firebaseUser.email || "").toLowerCase();
      const existsLocally = Boolean(registry[emailKey]);

      if (!isSignupMode && additionalInfo?.isNewUser && !existsLocally) {
        await auth.signOut();
        setFeedback({
          type: "error",
          text: "No account found for this Google profile. Switch to Create Account first.",
        });
        setIsSubmitting(false);
        return;
      }

      const storedProfile = saveUserToRegistry({
        name: firebaseUser.displayName || "E-Cell Member",
        email: firebaseUser.email,
        provider: "google",
        photoURL: firebaseUser.photoURL || "",
        track: form.track,
      });
      const sessionUser = setActiveSession(storedProfile);
      setUser(sessionUser);

      setFeedback({
        type: "success",
        text: isSignupMode
          ? "Member account created! Redirecting to portal..."
          : "Google authentication verified! Opening portal...",
      });

      setTimeout(() => {
        setIsSubmitting(false);
        navigate("dashboard");
      }, 500);
    } catch (error) {
      console.error("Google sign-in error:", error);
      setFeedback({ type: "error", text: formatGoogleError(error) });
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isSignupMode = activePage === "signup";
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim().toLowerCase();
    const rawPassword = form.password;

    if (isSignupMode && trimmedName.length < 2) {
      setFeedback({ type: "error", text: "Please enter your full name." });
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFeedback({ type: "error", text: "Please enter a valid email address." });
      return;
    }

    if (!rawPassword || (isSignupMode && rawPassword.length < 6)) {
      setFeedback({
        type: "error",
        text: isSignupMode
          ? "Password must be at least 6 characters long."
          : "Please enter your password.",
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback({ type: "", text: "" });

    try {
      const registry = loadUsersRegistry();
      const hashed = await hashPassword(rawPassword);

      if (isSignupMode) {
        if (registry[trimmedEmail]) {
          setFeedback({
            type: "error",
            text: "An account with this email already exists. Sign in instead.",
          });
          setIsSubmitting(false);
          return;
        }

        const profile = saveUserToRegistry({
          name: trimmedName,
          email: trimmedEmail,
          passwordHash: hashed,
          provider: "credentials",
          track: form.track,
        });
        const sessionUser = setActiveSession(profile);
        setUser(sessionUser);

        setFeedback({
          type: "success",
          text: "Account created! Launching your E-Cell Member Portal...",
        });

        setTimeout(() => {
          setIsSubmitting(false);
          navigate("dashboard");
        }, 500);
        return;
      }

      // Sign-in mode
      const existing = registry[trimmedEmail];
      if (!existing) {
        setFeedback({
          type: "error",
          text: "No member account found for this email. Create an account first.",
        });
        setIsSubmitting(false);
        return;
      }

      if (existing.provider === "google" && !existing.passwordHash && !existing.legacyPassword) {
        setFeedback({
          type: "error",
          text: "This email is linked to Google Sign-In. Use 'Continue with Google' above.",
        });
        setIsSubmitting(false);
        return;
      }

      const matchesHash = existing.passwordHash && existing.passwordHash === hashed;
      const matchesLegacy =
        !existing.passwordHash &&
        existing.legacyPassword &&
        existing.legacyPassword === rawPassword;

      if (!matchesHash && !matchesLegacy) {
        setFeedback({
          type: "error",
          text: "Incorrect email or password. Please verify your credentials.",
        });
        setIsSubmitting(false);
        return;
      }

      // Upgrade legacy plaintext password to SHA-256 hash transparently
      const upgraded = saveUserToRegistry({
        ...existing,
        passwordHash: hashed,
      });
      const sessionUser = setActiveSession(upgraded);
      setUser(sessionUser);

      setFeedback({
        type: "success",
        text: "Credentials verified! Opening Member Portal...",
      });

      setTimeout(() => {
        setIsSubmitting(false);
        navigate("dashboard");
      }, 450);
    } catch (err) {
      console.error("Credential auth error:", err);
      setFeedback({
        type: "error",
        text: "Authentication failed unexpectedly. Please try again.",
      });
      setIsSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.signOut();
    } catch {
      // Ignore Firebase sign-out warning if local credential session only
    }
    clearActiveSession();
    setUser(null);
    setForm({
      name: "",
      email: "",
      password: "",
      track: "Technical & Product",
    });
    navigate("home");
  };

  const handleUpdateTrack = (newTrack) => {
    const updated = updateActiveUserTrack(newTrack);
    if (updated) setUser(updated);
  };

  if (activePage === "login" || activePage === "signup") {
    return (
      <AuthPage
        isSignup={activePage === "signup"}
        form={form}
        setForm={setForm}
        feedback={feedback}
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        onGoogleLogin={handleGoogleLogin}
        onSwitchMode={(targetMode) => navigate(targetMode)}
        onGoHome={() => navigate("home")}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#060609] text-zinc-100">
      <Navbar
        page={activePage}
        isLoggedIn={isLoggedIn}
        user={user}
        onNavigate={navigate}
        onLogout={handleLogout}
      />

      {activePage === "dashboard" && isLoggedIn ? (
        <DashboardPage
          user={user}
          onUpdateTrack={handleUpdateTrack}
          onNavigate={navigate}
        />
      ) : (
        <LandingPage isLoggedIn={isLoggedIn} onNavigate={navigate} />
      )}

      <Footer onNavigate={navigate} />
    </div>
  );
}
