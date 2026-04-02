# 🧠 Solo Leveling Task Manager — Build Plan (Chunked)

This is a **vibe-coding friendly roadmap** broken into small, testable chunks.

Each chunk:
- has one goal
- is demoable quickly
- leaves the app in a working state

---

# 🧱 Chunk 0 — App Shell

## Goal
App runs locally and deploys successfully.

## Build
- React + Vite + TypeScript
- Tailwind CSS
- Basic routing
- Dark theme
- Bottom nav
- Deploy to Netlify

## Test
- App loads locally
- Deploy works
- Routes refresh correctly
- Mobile layout looks okay

## Done When
You have a clean, empty "Hunter System" UI running online.

---

# 📱 Chunk 1 — PWA Installability

## Goal
App can be installed on your phone.

## Build
- `manifest.webmanifest`
- App icons (192 + 512)
- PWA plugin (vite-plugin-pwa)
- Standalone display mode
- Theme color

## Test
- Install prompt appears
- Can install to home screen
- Opens without browser UI
- Icon looks correct

## Done When
App behaves like a real installable app.

---

# 📝 Chunk 2 — Local Tasks (No Backend)

## Goal
Core UX works before backend.

## Build
- Task list UI
- Add task
- Complete task
- Delete task
- Local state only
- Fake XP bar

## Test
- Create task
- Complete task
- XP updates
- Refresh resets state (OK)

## Done When
The core interaction feels fun.

---

# 🗄️ Chunk 3 — Supabase Tasks (No Auth)

## Goal
Persist tasks in database.

## Build
- Supabase project
- `tasks` table
- Hardcoded test user
- CRUD via Supabase

## Test
- Create → refresh → still there
- Complete → refresh → saved
- Delete → refresh → gone

## Done When
Data persists.

---

# 🔐 Chunk 4 — Authentication

## Goal
Each user has their own data.

## Build
- Supabase auth
- Login/signup
- Protected routes
- Attach `user_id` to tasks

## Test
- Sign up
- Sign in
- Data is user-specific

## Done When
App is multi-user safe.

---

# 🧬 Chunk 5 — Profile + XP

## Goal
Make progression persistent.

## Build
- `profiles` table
- XP + level system
- Rank field
- Profile card UI

## Test
- Complete task → XP updates
- Refresh → XP persists
- Level-up works

## Done When
Progression is real.

---

# ⚙️ Chunk 6 — Server-Side Task Completion

## Goal
Secure progression logic.

## Build
- Netlify Function: `complete-task`
- Validate user + task
- Award XP/gold
- Update profile

## Test
- Task completes via API
- XP updates correctly
- Cannot double-complete

## Done When
Game logic is not client-trust-based.

---

# 🏠 Chunk 7 — Dashboard

## Goal
One polished main screen.

## Build
- Profile card
- XP bar
- Today’s tasks
- Quick add button

## Test
- Dashboard loads fast
- Task updates reflect instantly
- Mobile UX feels good

## Done When
You can daily-use the app.

---

# ⚔️ Chunk 8 — Task Difficulty

## Goal
Make tasks feel like quests.

## Build
- Difficulty levels:
  - easy
  - normal
  - hard
  - boss
- Reward scaling
- UI styling by difficulty

## Test
- Rewards differ correctly
- UI reflects difficulty

## Done When
Tasks feel gamified.

---

# 📅 Chunk 9 — Daily Quests

## Goal
Add system-generated goals.

## Build
- `quests` table
- 3 daily quests
- Progress tracking
- Claim rewards

## Test
- Quests appear
- Progress updates
- Rewards claim once only

## Done When
Second gameplay loop exists.

---

# 🏆 Chunk 10 — Achievements

## Goal
Make progress meaningful.

## Build
- Achievements table
- Unlock conditions
- Toast/modal UI

## Test
- Unlock triggers correctly
- No duplicates
- UI displays achievements

## Done When
Milestones feel rewarding.

---

# 📡 Chunk 11 — Offline Lite

## Goal
App works without internet (basic level).

## Build
- Cache app shell
- Cache assets
- Offline fallback
- Optional action queue

## Test
- Load once
- Turn off internet
- App still opens

## Done When
App is usable offline-ish.

---

# ✨ Chunk 12 — Polish

## Goal
Make it feel like a real product.

## Build
- Level-up animations
- Better UI polish
- Streak visuals
- Mobile spacing fixes
- Install UX improvements

## Test
- Use on phone for a day
- No friction
- Fast interactions

## Done When
Feels addictive and smooth.

---

# 🧠 Rules for Vibe Coding

## Keep chunks small
If it can't be demoed in 30 seconds → too big.

## Good chunk examples
- Add task modal
- Show XP bar
- Connect tasks to DB

## Bad chunk examples
- Build backend
- Add gamification system
- Make app offline

---

# 🧪 Session Template

Use this every time:

## Goal
What should work at the end?

## Files touched
Keep under ~8 files.

## Manual test
Exact steps to verify.

## Done when
One clear sentence.

---

# 🚀 Recommended First 6 Chunks

1. App shell  
2. PWA install  
3. Local tasks  
4. DB tasks  
5. Auth  
6. Profile + XP  

After that, you already have a usable app.

---

# 🧭 Guiding Principle

> Build vertically, not horizontally.

Each step should:
- add a feature
- be testable immediately
- not break previous work

---

# 🎯 MVP Stop Point

You can stop after:

- Chunk 0–7

And already have:
- installable app
- real accounts
- persistent tasks
- XP system
- usable dashboard

Everything after = expansion.

---