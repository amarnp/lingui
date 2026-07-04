# Curso de Español — a personal Spanish learning program (A1 → C2)

A structured, academic, source-grounded Spanish course. **Latin American Spanish** is
the main track; **European (Peninsular) Spanish** is marked throughout as a comparison
track. This build ships the **complete framework** plus **fully-authored A1 lessons 1–3**,
with a roadmap and architecture ready to grow to the full 20-lesson A1 course and on
through A2, B1, B2, C1, C2.

The whole thing is a **single static web app** — no build step, no backend, no database.
Open it in a browser and it runs.

---

## What's in this project

### `index.dc.html` — the live app  ✅
The entry point. (`index.html` is a tiny redirect to it, so hosting at a domain root works
with zero configuration.) Everything works immediately, with no build step:

- **Dashboard** with progress, **lesson list** (3 available + the full 20-lesson A1 roadmap),
  **lesson pages**, **vocabulary index**, **dictionary "further-reading" pages**,
  **exercises page**, **exercise history**, **search**, and a **sources** page.
- **Reusable embedded widgets:** audio button, pronunciation record-and-compare,
  vocabulary links, grammar notes, cultural notes, **Latin-American vs. European
  variant notes**, exercise blocks with self-check, and summary boxes.
- **Audio** via the browser's speech synthesis (prefers a Latin American Spanish voice),
  with every control able to point at a real audio file later.
- **Pronunciation practice:** hear the model, record yourself, replay, and compare —
  multiple attempts (MediaRecorder + IndexedDB).
- **Exercises:** translation (both directions), multiple-choice grammar,
  fill-in / conjugation drills, and flashcard vocabulary recall — all self-checking.
- **Persistence:** attempts, scores, timestamps and progress are saved locally
  (localStorage) and exportable to JSON; recordings live in IndexedDB.
- **Light / dark theme** toggle in the header, on a teal academic accent. The UI reads in
  English; Spanish is phased into lesson titles as you advance.

> Content lives in `content/*.js` — structured, readable, version-controllable data,
> separate from the app code. Learner data is stored separately in the browser.

---

## How to run

Just open `index.dc.html` in a modern browser (Chrome/Edge/Safari/Firefox). For
microphone recording, the page must be served over `localhost` or `https` — e.g.:

```bash
npx serve .        # then open the printed URL
```

## How to host (public, static)

Any static host with HTTPS works — Cloudflare Pages, Netlify, GitHub Pages, Vercel.
Deploy the repository root as-is; the `index.html` redirect makes the site root open the
app automatically. HTTPS is required for the microphone (pronunciation practice).

Keep `index.dc.html`, `support.js`, and the `content/` folder together — that trio is the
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
runtime) and `content/*.js`. Runs with no backend; deploys as static files.

**2. Assumptions.**
- *"Local web app with filesystem persistence, no database"* → in a browser-only app the
  faithful equivalent is **localStorage + IndexedDB** (data stays on your machine, never on
  a server, and exports to JSON).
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
→ near future (ir a) → recent past (pretérito perfecto) → survival Spanish. Lessons 1–3 are
fully authored; 4–20 are the roadmap. Each lesson has: title + CEFR level, objectives,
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
├─ content/            # lesson & dictionary content (data, not code)
│  ├─ curriculum.js    #   meta · 20-lesson roadmap · sources
│  ├─ lessons.js       #   full A1 lessons 1–3 (block content)
│  ├─ vocab.js         #   dictionary entries (lessons 1–2)
│  └─ vocab-l3.js      #   dictionary entries (lesson 3: pronouns & verbs)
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
