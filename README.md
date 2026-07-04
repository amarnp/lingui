# Curso de Español — a personal Spanish learning program (A1 → C2)

A structured, academic, source-grounded Spanish course. **Latin American Spanish** is
the main track; **European (Peninsular) Spanish** is marked throughout as a comparison
track. This build ships the **complete framework** plus the **complete, fully-authored
20-lesson A1 course (lessons 1–20)**, with an architecture ready to grow on through A2, B1,
B2, C1, C2.

The whole thing is a **single-page app with no build step and no database** — just static
content files plus a tiny zero-dependency Node server that serves them and saves your progress
to a file on disk. Run `node server.js` and open the printed URL.

---

## What's in this project

### `index.dc.html` — the live app  ✅
The entry point. (`index.html` is a tiny redirect to it, so hosting at a domain root works
with zero configuration.) Everything works immediately, with no build step:

- **Dashboard** with progress, **lesson list** (all 20 A1 lessons available),
  **lesson pages**, **vocabulary index**, **dictionary "further-reading" pages**,
  **exercises page**, **search**, and a **sources** page.
- **Reusable embedded widgets:** audio button, pronunciation record-and-compare,
  vocabulary links, grammar notes, cultural notes, **Latin-American vs. European
  variant notes**, exercise blocks with self-check, and summary boxes.
- **Audio** via the browser's speech synthesis (prefers a Latin American Spanish voice),
  with every control able to point at a real audio file later.
- **Pronunciation practice:** hear the model, record yourself, replay, and compare —
  multiple attempts (MediaRecorder + IndexedDB).
- **Exercises:** translation (both directions), multiple-choice grammar,
  fill-in / conjugation drills, and flashcard vocabulary recall — all self-checking.
- **Persistence:** your latest answer per exercise, completed lessons, notes and settings are
  saved by the server to `data/progress.json` on disk (loaded on start, saved on change) and are
  exportable/importable as JSON.
- **Light / dark theme** toggle in the header, on a teal academic accent. The UI reads in
  English; Spanish is phased into lesson titles as you advance.

> Content lives in `content/*.js` — structured, readable, version-controllable data,
> separate from the app code. Learner data is stored separately in the browser.

---

## How to run

The app **must be run through its server** — it saves progress to a file on disk, so opening
the files directly (`file://`) is not supported. Run the tiny built-in Node server (zero
dependencies) and open the printed URL:

```bash
node server.js        # or: npm start   →   http://localhost:8137/
```

Your progress (lessons completed, your latest answer for each exercise, notes, settings) is
persisted to **`data/progress.json`** on disk — loaded on start (your last answers are restored
in each lesson) and saved automatically on every change. If the app is opened without the server
running, it shows a short "run the server" screen instead of loading. Serving over `localhost`
also enables microphone recording (pronunciation practice), which browsers gate to
`localhost`/`https`.

## How to host

Because progress is saved through the server's `/api/state` endpoint, the app needs a **Node
runtime** to run — a pure static/CDN host (Cloudflare Pages, GitHub Pages, plain S3) is not
enough on its own. Deploy on any host that can run `node server.js` (a small VM/container, Fly.io,
Render, Railway, etc.), ideally behind HTTPS (required for the microphone). Set `PORT`/`HOST` via
environment variables as needed.

Keep `index.dc.html`, `support.js`, `server.js`, and the `content/` folder together — that is the
whole app.

---

## Working on it

This is a normal static project, editable in **Claude Code** *and* **Claude Design**:

- **Content** (`content/*.js`) is plain data — ideal for Claude Code (bulk authoring, Git)
  and equally editable in Claude Design (instant visual check that links/exercises render).
- **App / UI / features** live in `index.dc.html` (a Design Component). Claude Design is
  the natural home — live preview, hot-reload, format-aware editing. Heavy hand-edits in a
  plain editor are possible but should be re-verified in Claude Design.

The full authoring recipe (exact lesson / block / exercise / dictionary schemas and the
step-by-step to add a lesson) lives in `CLAUDE.md`.

---

## Technical approach, assumptions & architecture

**1. Technical approach.** A single-file browser app (the entry point is a Design
Component, `index.dc.html`, React under the hood) plus `support.js` (the self-contained
runtime) and `content/*.js`, served by a tiny zero-dependency Node server (`server.js`) that
also persists learner progress to a JSON file on disk.

**2. Assumptions.**
- *"Local web app with filesystem persistence, no database"* → taken literally: progress is
  written to a **file on disk** (`data/progress.json`) by `server.js` via a small `/api/state`
  endpoint — no database, and the data stays on your machine. (An earlier browser-only
  localStorage design was replaced by this file-backed, server-required approach.)
- *"Google/third-party pronunciation widget"* → none is reliably embeddable for arbitrary
  text without an API key/backend, so we use the **Web Speech API** (Latin American voice
  preferred) and leave a clean hook for real audio files in a `media/` folder.
- Audio voice quality depends on the operating system's installed Spanish voices.

**3. Content architecture (and why).** Content-first. Lesson bodies are **structured,
readable data** (block arrays in `content/*.js`) — searchable, indexable, diffable, and
editable without touching app code. **Interactive features are reusable component tags**
rendered at runtime, never copied into each lesson. Small **metadata** carries title, CEFR
level, order, tags, the vocabulary index and source references, which drive navigation,
search, and dictionary cross-links. Learner **attempts, scores, timestamps and recordings
are stored separately** from the source.

**4. A1 curriculum structure.** A coherent 20-lesson A1 sequence from absolute-beginner
foundations to late-A1 competence — pronunciation & alphabet → nouns/gender/number/articles
→ pronouns & regular present (+ ser) → ser/estar → adjectives → tener/hay/possession →
numbers/time → dates/weather → irregular & stem-changing verbs → reflexives & routine →
gustar → family → food → city/directions → home → clothing/shopping → questions & negation
→ near future (ir a) → recent past (pretérito perfecto) → survival Spanish. All 20 lessons
are fully authored. Each lesson has: title + CEFR level, objectives,
grammar, pronunciation, core vocabulary, examples, cultural notes, variant notes,
supplementary vocabulary, exercises with self-check, a quick-revision summary, and a
dictionary "further reading" entry for every word.

**5. Authoritative sources.** CEFR / Council of Europe; Instituto Cervantes *Plan
Curricular (PCIC)*; Real Academia Española & ASALE (DLE, *Nueva gramática*, *Ortografía*,
DPD); DELE/SIELE for skill calibration; IPA for transcriptions. Full list on the app's
**Sources** page.

---

## Folder structure

```
.
├─ index.html          # tiny redirect → index.dc.html (clean site root for hosting)
├─ index.dc.html       # the live app (open / edit this)
├─ support.js          # the runtime — KEEP; the app won't run without it
├─ server.js           # optional zero-dep Node server: serves the app + saves progress to a file
├─ package.json        # `npm start` → node server.js (no dependencies)
├─ content/            # lesson & dictionary content (data, not code)
│  ├─ curriculum.js    #   meta · 20-lesson roadmap · sources
│  ├─ lessons.js       #   full A1 lessons 1–20 (block content)
│  ├─ vocab.js         #   dictionary entries (lessons 1–2)
│  ├─ vocab-l3.js      #   dictionary entries (lesson 3: pronouns & verbs)
│  └─ vocab-l04.js … vocab-l20.js  # dictionary entries, one file per lesson 4–20
├─ data/               # created by server.js — your progress.json (gitignored, per-machine)
├─ CLAUDE.md           # project memory + full content-authoring recipe
└─ README.md           # this file
```

## Extending the course

- **New lesson:** add an entry to `content/curriculum.js` `roadmap` (set
  `status: 'available'`) and a `C.lessons['a1-04'] = {…}` object in `lessons.js` using the
  same block types. Add words to a `content/vocab-l0X.js` and register it in
  `index.dc.html`'s `<helmet>`. (See `CLAUDE.md` for exact schemas.)
- **New level (A2…):** the same structures hold any level — add lessons with
  `level: 'A2'` and a continuing `order` counter; they flow through the dashboard, lists,
  search and dictionary automatically.
- **Real audio:** drop files in a `media/` folder and reference them from audio controls.
