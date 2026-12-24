# E-Cell SMVIT — Authentication & Member Portal

Official member onboarding, authentication, and venture portal for **E-Cell SMVIT Bengaluru** (Sir M. Visvesvaraya Institute of Technology), built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Firebase Google OAuth 2.0**.

**Live Deployment:** [ecell-executive-task.vercel.app](https://ecell-executive-task.vercel.app/)

---

## Key Capabilities

- **Institutional Landing Experience (`#home`)** — Architectural dark-mode interface featuring E-Cell SMVIT cohort metrics, core incubation pillars, and filterable program tracks (*Flagship*, *Technical*, *Incubation*).
- **Split-Screen Authentication (`#login` / `#signup`)** — Dual-mode authentication supporting:
  - **Firebase Google OAuth 2.0** (`signInWithPopup` on desktop, `signInWithRedirect` + `getRedirectResult` on mobile viewports).
  - **Multi-Account Credential Vault** with Web Crypto `SHA-256` password hashing, live password strength scoring, visibility toggle, and semantic error/success states.
- **Interactive Member Portal (`#dashboard`)** — Verified digital member pass (`EC-26-XXXX`), live vertical assignment (*Technical & Product*, *Venture Strategy*, *Design & Media*, *Operations & Growth*), one-click sprint RSVPs, onboarding readiness checklist, and venture concept submission queue.
- **Two-Way Hash Navigation** — Synchronized with browser `hashchange` events so deep links (`#home`, `#login`, `#signup`, `#dashboard`) and browser Back/Forward controls work without page reloads.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 (Functional Components + Hooks) |
| **Build Tool** | Vite 8 + `@vitejs/plugin-react` (Oxc) |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) + Custom CSS Design Tokens |
| **Authentication** | Firebase Auth v12 (Google OAuth 2.0) + Web Crypto `SHA-256` |
| **Linting** | Oxlint |
| **Deployment** | Vercel |

---

## Project Structure

```text
ecell-executive-task/
├── public/
│   └── favicon.svg               # Custom E-Cell geometric favicon
├── src/
│   ├── assets/
│   │   └── ecell-logo.webp       # Official E-Cell SMVIT emblem
│   ├── components/
│   │   ├── AuthPage.jsx          # Split-screen Sign In & Create Account UI
│   │   ├── DashboardPage.jsx     # Interactive Member & Venture Portal
│   │   ├── Footer.jsx            # Institutional footer & quick links
│   │   ├── Icons.jsx             # Zero-dependency inline SVG icon suite
│   │   ├── LandingPage.jsx       # Hero, metrics, pillars & filterable tracks
│   │   └── Navbar.jsx            # Sticky glassmorphic navigation bar
│   ├── utils/
│   │   └── authStorage.js        # SHA-256 hashing, multi-user registry & session state
│   ├── App.jsx                   # Hash router, auth handlers & session orchestration
│   ├── firebase.js               # Firebase SDK initialization via Vite env vars
│   ├── index.css                 # Tailwind v4 import, grid masks & surface tokens
│   └── main.jsx                  # React root mount
└── index.html
```

---

## Local Setup

1. **Clone and install dependencies**
   ```bash
   git clone https://github.com/hemantpranjal007/ecell-executive-task.git
   cd ecell-executive-task
   npm install
   ```

2. **Configure environment variables**
   Create a `.env` file in the project root with your Firebase web app credentials:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Lint & build for production**
   ```bash
   npm run lint
   npm run build
   ```
