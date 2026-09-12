# 📚 Study Quest

**Study Quest** is a gamified, single-page study tracker that turns your subjects, tasks, and habits into an RPG-style progression system. Complete tasks, keep up daily habits, and earn XP to level up — all backed by your own Supabase database.

No build step, no frameworks to install, no backend to deploy — it's a single self-contained HTML file that runs entirely in the browser and talks directly to Supabase.

---

## ✨ Features

- **📊 Dashboard** — at-a-glance view of your level, XP, streaks, today's tasks, and recent activity
- **📖 Subjects** — organize your studies into subjects, each with its own progress ring and XP total
- **✅ Tasks** — create, filter, sort, and search tasks with due dates, priorities, and custom XP rewards
- **🔁 Habits** — track daily habits with streak counters and XP rewards
- **📁 Resources** — attach notes, links, or files (PDFs, videos, references) to any subject, including drag-and-drop uploads
- **🎁 Rewards** — set up a custom XP shop to redeem real-life rewards you've earned
- **📈 Progress** — overall completion ring, per-subject progress, and a full XP activity log
- **🎮 Leveling system** — an escalating XP curve (each level costs more than the last) with a satisfying audio "ding" on level-up
- **🎨 Fully themeable** — six built-in presets (Alduin, Terminal, Miami Nights, Olivia, Cheesecake, Pale Nimbus) plus a live custom theme editor with color pickers
- **🔐 Your own backend** — all data lives in your personal Supabase project; nothing is sent anywhere else

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| UI | Vanilla JavaScript (no framework), Tailwind CSS (CDN) |
| Fonts | Space Grotesk, Inter, Playfair Display (Google Fonts) |
| Backend | [Supabase](https://supabase.com) (Postgres + Auth + Row Level Security) |
| Hosting | Static — deployable anywhere (Vercel, Netlify, GitHub Pages, etc.) |

There is no build process. `index.html` contains all markup, styles, and logic in one file.

---

## 🚀 Getting Started

### 1. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) and create a new project (the free tier is sufficient).
2. Once created, grab your **Project URL** and **anon public key** from **Settings → API**.

### 2. Set up the database schema

1. Open the **SQL Editor** in your Supabase dashboard.
2. Open `index.html` locally in a browser — since no credentials are configured yet, you'll land on the setup screen.
3. Click **View Database Schema**, copy the SQL shown, and run it in the Supabase SQL Editor.

This creates all required tables (`profiles`, `subjects`, `tasks`, `habits`, `habit_completions`, `resources`, `rewards`, `reward_redemptions`, `xp_transactions`) with Row Level Security enabled, so each user can only ever access their own data.

### 3. Connect the app

1. Open `index.html` in a browser (or your deployed URL).
2. Paste in your Supabase **Project URL** and **anon key** on the setup screen.
3. Sign up for an account, verify your email if prompted, and log in.
4. Walk through the short onboarding flow to add your first subject, task, habit, and reward — or skip it entirely.

Credentials are stored in your browser's `localStorage` only; they are never sent anywhere except directly to your own Supabase project.

---

## 📂 Project Structure

```
study-quest/
├── index.html          # The entire application (HTML + CSS + JS)
└── Assets/
    └── SQ_Icon.png      # Favicon
```

---

## 🌐 Deployment

Study Quest is a static site — deploy it anywhere that serves plain HTML.

### Deploy to Vercel (recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import your repository.
3. Framework Preset: **Other** (no build step needed).
4. Click **Deploy**.

Every subsequent `git push` to your main branch will automatically redeploy.

### Deploy anywhere else

Since it's a single static HTML file with no build step, it also works out of the box on Netlify, GitHub Pages, Cloudflare Pages, or any static file host — just make sure `index.html` is served at the root.

---

## 🎮 The Leveling System

XP is earned by completing tasks and habits, and spent by redeeming rewards. Levels use an escalating cost curve rather than a flat amount per level:

```
Level 1 → 2:  500 XP
Level 2 → 3:  750 XP
Level 3 → 4: 1000 XP
Level 4 → 5: 1250 XP
...and so on (+250 XP per level)
```

This is fully configurable via the `XP_BASE` and `XP_INCREMENT` constants near the top of the script.

Progress can be fully reset from **Settings → Danger Zone → Reset Progress to Level 1** — this clears your XP history only, leaving your subjects, tasks, habits, and resources untouched.

---

## 🎨 Theming

Six presets are available out of the box, each color-theory-balanced for proper contrast between text, surface, and accent colors:

- **Alduin** (default) — warm parchment & gold
- **Terminal** — classic green-on-black CRT
- **Miami Nights** — cyan & hot pink vaporwave
- **Olivia** — soft pink & neutral gray
- **Cheesecake** — cream & raspberry
- **Pale Nimbus** — cool light mode

You can also build a fully custom theme from **Settings → Appearance → Custom**, picking your own background, surface, accent, text, and border colors with live preview.

---

## 🔒 Security Notes

- All tables have Row Level Security (RLS) enabled — a user can only ever read or write their own rows, enforced at the database level via `auth.uid() = user_id`.
- The Supabase anon key is safe to expose publicly by design; RLS policies are what actually protect the data, not key secrecy.
- Uploaded resource files are stored as base64 data URLs directly in the `resources` table rather than in Supabase Storage — fine for small notes and documents, but be mindful of file size for larger uploads.

---

## 📄 License

This project is provided as-is for personal use. Feel free to fork, modify, and adapt it to your own study workflow.
