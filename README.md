# CareerOS — AI-Powered Personal Career Mentor

CareerOS is an 8-block connected career operating system for college students, guiding learners from zero or existing knowledge to job readiness across multiple target job roles.

## The 8 Connected Building Blocks
1. **Discover** — Captures education, existing technical knowledge, interests, daily study hours, learning preferences, and desired job roles.
2. **Roadmap** — Personalized, adaptive multi-phase roadmaps per selected job role (Phases → Skills → Topics → Milestones).
3. **Learn & Upskill** — Dedicated per-skill learning pages with verified documentation, YouTube playlists/courses, practice exercises, quizzes, and revision drills.
4. **Build & Showcase** — Recommends projects strictly from skills actually demonstrated and lets students showcase their builds.
5. **Opportunities** — Recommends relevant hackathons, certifications, and competitions aligned with active roles.
6. **Professional Identity** — Builds resumes, portfolios, and LinkedIn checklists from verified skills and finished projects.
7. **Internships & Jobs** — Real database-backed job readiness score, interview preparation, and application tracking.
8. **AI Career Agent** — Secure backend Gemini mentor connected across all 7 blocks with persistent chat history.

## Tech Stack
- **Frontend**: React 19, Vite 6 (JavaScript), React Router v7, Lucide React, CSS3
- **Backend**: Node.js + Express (secure proxy for Gemini API and Firebase Admin verification)
- **Auth & Database (Phases 2–10 Upgrade)**: Firebase Authentication & Cloud Firestore

---

## Setup Guide (Firebase + Gemini API)

> **Security Rule:** Never paste private keys or service account JSON files into frontend code (`src/`), chat messages, or Git commits. Keep `.env` and `*service-account*.json` local only (both are listed in `.gitignore`).

### Step 1: Create a Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/) and sign in with your Google account.
2. Click **Add project** (or **Create a project**), name it `careeros` (or similar), and click **Continue**.
3. Google Analytics is optional—click **Create project**, then **Continue** when ready.

### Step 2: Enable Firebase Authentication
1. In the left sidebar, open **Build → Authentication** and click **Get started**.
2. Under **Sign-in method**, click **Email/Password**.
3. Toggle **Enable** on (the first switch) and click **Save**. *(Email/Password automatically powers Registration, Login, Logout, and Forgot Password reset emails.)*

### Step 3: Enable Cloud Firestore
1. In the left sidebar, open **Build → Firestore Database** and click **Create database**.
2. Choose a region close to you and click **Next**.
3. Start in **Production mode** (or Test mode temporarily) and click **Create**.
4. Once `firestore.rules` is added in Phase 2, paste those rules into **Firestore Database → Rules** and click **Publish**.

### Step 4: Get the Firebase Web SDK Config (`VITE_FIREBASE_*`)
1. Click the **Gear icon** next to *Project Overview* → **Project settings**.
2. Scroll down to **Your apps** and click the **Web (`</>`)** icon.
3. Register the app (e.g., `CareerOS Web`) and click **Register app**.
4. Copy the values from `firebaseConfig` into `.env`:
   - `apiKey` → `VITE_FIREBASE_API_KEY`
   - `authDomain` → `VITE_FIREBASE_AUTH_DOMAIN`
   - `projectId` → `VITE_FIREBASE_PROJECT_ID`
   - `storageBucket` → `VITE_FIREBASE_STORAGE_BUCKET`
   - `messagingSenderId` → `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `appId` → `VITE_FIREBASE_APP_ID`

### Step 5: Get Firebase Admin Credentials (Backend Only)
1. In **Project settings**, open the **Service accounts** tab.
2. Click **Generate new private key** → **Generate key** to download the JSON file.
3. Move that file into your project root and rename it `firebase-service-account.json` (already gitignored), OR copy `project_id`, `client_email`, and `private_key` into `.env`.

### Step 6: Obtain a Gemini API Key (Backend Only)
1. Visit [Google AI Studio](https://aistudio.google.com/apikey) and sign in.
2. Click **Create API key** and copy the key.
3. Paste it into `.env` as `GEMINI_API_KEY=...` (never prefix it with `VITE_`).

---

## Running Locally
```bash
npm install
npm run dev
```
- Frontend runs at `http://localhost:5173`
- Express backend runs at `http://localhost:4000`
