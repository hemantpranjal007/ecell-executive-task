# E-Cell SMVIT — Authentication & Member Portal

Authentication and member portal for **E-Cell SMVIT Bengaluru** (The Entrepreneurship Cell of Sir M. Visvesvaraya Institute of Technology), built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Firebase Google OAuth 2.0**.

- **Portal Deployment:** [ecell-executive-task.vercel.app](https://ecell-executive-task.vercel.app/)
- **Official Organization Site:** [ecellsmvit.in](https://www.ecellsmvit.in/)

---

## Features

- **Landing Page (`#home`)** — Highlights E-Cell SMVIT's official metrics (`4+ Years`, `20+ Speakers`, `15+ Events`, `3000+ Footfall`), mission & vision, five core functional wings (*Corporate Relations*, *Operations*, *Events & Marketing*, *Design & Media*, *Tech*), and backed campus startups (*Raahe.co*, *AERS*, *ShareWallet*, *Tvara*).
- **Authentication (`#login` / `#signup`)** — Split-screen authentication supporting:
  - **Firebase Google OAuth 2.0** (`signInWithPopup` on desktop, `signInWithRedirect` + `getRedirectResult` on mobile viewports).
  - **Browser-Stored Email & Password Accounts** with Web Crypto `SHA-256` password hashing, password strength feedback, visibility toggle, and domain preference selection.
- **Member Dashboard (`#dashboard`)** — Displays authenticated session details, editable preferred E-Cell wing, direct email inquiry composer addressed to official E-Cell SMVIT inboxes (`ecellsmvit@gmail.com` and `connect.ecellsmvit@gmail.com`), official directory links, and a private local browser scratchpad for startup/project notes.
- **Two-Way Hash Routing** — Synchronized with browser `hashchange` events so `#home`, `#login`, `#signup`, and `#dashboard` work seamlessly with browser Back/Forward navigation.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 |
| **Build Tool** | Vite 8 + `@vitejs/plugin-react` |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`) + Custom CSS Tokens |
| **Authentication** | Firebase Auth v12 (Google OAuth 2.0) + Web Crypto `SHA-256` |
| **Linting** | Oxlint |
| **Deployment** | Vercel |

---

## Local Setup

1. **Install dependencies**
   ```bash
   git clone https://github.com/hemantpranjal007/ecell-executive-task.git
   cd ecell-executive-task
   npm install
   ```

2. **Configure environment variables**
   Create a `.env` file in the project root with your Firebase web app configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

3. **Run & verify**
   ```bash
   npm run dev
   npm run lint
   npm run build
   ```
