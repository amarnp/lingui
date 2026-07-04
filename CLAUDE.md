# CLAUDE.md — project memory for "Curso de Español"

This file loads automatically in every chat for this project. Read it first, then skim
`README.md` and `content/curriculum.js` to confirm current status before doing work.

## What this is
A personal, academic, source-grounded Spanish course (CEFR A1 → C2) — no build step, no
database. Static content files served by a tiny zero-dep Node server (`server.js`) that also
persists progress to a file on disk; the app is server-only (run `node server.js`, no `file://`).
The entry point is **`index.dc.html`** (a Design Component — React under the hood) + **`support.js`** (the
self-contained runtime) + **`content/*.js`** (the lesson/dictionary data). `index.html` is
a tiny redirect to `index.dc.html` so a hosted site root opens the app automatically.

Develop it in **Claude Code** *and* **Claude Design**: content (`content/*.js`) is plain
data, fine in either; app/UI work on `index.dc.html` belongs in Claude Design (native DC
tooling — live preview, hot-reload). Keep `index.dc.html` + `support.js` + `content/`
together; that trio is the whole app. (An earlier Astro/MDX self-host starter was removed —
the DC app is the single source of truth.)

## Locked decisions (do not change without asking)
- **Main track:** broadly neutral **Latin American Spanish**. **Comparison track:**
  European (Peninsular) Spanish, always marked in a distinct **VariantNote** callout —
  never mix variants silently.
- **Register:** **tú** default · **usted** taught normally · **vos** (Río de la Plata,
  much of Central America) introduced as recognition + culture notes.
- **Audio:** browser Web Speech API (prefer a Latin American Spanish voice). Every audio
  control should also accept a real audio-file path (future `media/` folder). No paid /
  third-party pronunciation widget (none embeds reliably without a backend).
- **Persistence: server-only (no localStorage, no `file://`).** The app MUST be served by
  `server.js` (zero-dep Node, `npm start`); progress lives in `data/progress.json` on disk. Four
  keys — `sp:attempts`/`sp:completed`/`sp:settings`/`sp:notes` — are `GET`/`PUT`-ed via `/api/state`.
  The `LS` object (bottom of the logic file) is an in-memory cache: `hydrate()` loads it from the
  server on boot (the app renders only after this resolves — `state.hydrated`), reads are synchronous
  against the cache, `set()` debounced-pushes the whole state back. If the API is unreachable
  (opened via `file://`, or served without `server.js`), `hydrate()` rejects and the app shows a
  "run the server" screen (`state.storageError`); a failed save fires a one-off `LS.onError` toast.
  Still exportable/importable to JSON (About page). Keep learner data SEPARATE from content. `data/`
  is gitignored. (This deliberately replaced the earlier browser-local/localStorage design.)
- **Attempts = latest-only, per exercise.** `sp:attempts` is an OBJECT keyed by `exId` holding the
  learner's most recent attempt for each exercise (score, total, timestamp, and `answers[]` =
  `{q,your,correct,ok}` per item) — not an append log. `saveAttempt` overwrites the entry;
  `attemptsMap()` reads it (ignoring any legacy array). On revisiting a lesson, `ExerciseRunner` /
  `Flashcards` pre-load from `props.saved` and render already-checked. (There is NO History page.)
- **Auto-completion:** a lesson is auto-marked complete once every one of its exercises has a
  passing attempt (score ≥ 60%); `saveAttempt` → `maybeAutoComplete`. Manual toggle still works and
  is respected (a manually un-marked lesson won't silently re-complete that session).
- **Visual:** teal academic accent. Locked to the **Modern academic** look (Source Sans 3
  headings/body, IBM Plex Mono labels). Two modes via a **Light/Dark toggle in the header**
  (`THEMES.light` / `THEMES.dark`; the old `scholarly` & `humanist` themes were removed).
  Light = warm off-white bg + teal `#1f4e5f`. Dark = warm charcoal/brown bg + **brightened**
  teal accent `#5cbccf`. Both carry semantic tokens: `onAccent` (text on accent fills),
  `ok/okBg`, `warn`, `bad/badBg`, `cultural` — use these, never hardcode `#fff`/greens/reds.
  Chosen mode persists in `LS 'sp:settings'.mode`; `document.body.style.background` is synced
  on mount + toggle. Avoid slop (no gradient spam, no emoji unless asked).
- **Exercise emphasis chosen by user:** translation (both directions), multiple-choice
  grammar, fill-in/conjugation, flashcard vocab recall. (Pron record-and-compare also in.)

## Architecture (content-first — keep it this way)
- Lesson content = structured, readable DATA in `content/*.js` (block arrays), separate
  from app code; searchable/version-controllable.
- `content/curriculum.js` — meta, the 20-lesson A1 roadmap (each has `status:
  "available" | "planned"`), and the sources list.
- `content/lessons.js` — full lessons keyed by id (`C.lessons["a1-01"]` …). Block types:
  heading, prose, grammar, pronunciation, table, vocabtable, examples, cultural, variant,
  collapsible, media, pronpractice. Exercises live on `lesson.exercises`; summary on
  `lesson.summary`; `lesson.vocabIndex` lists dictionary slugs for "further reading".
- `content/vocab.js` + `content/vocab-l3.js` — dictionary entries keyed by slug (word,
  pos, gender, plural, pron IPA, definition, register, examples, etymology, synonyms,
  antonyms, dialect, family, conjugation, lessons). Lesson prose links words via
  `[[slug]]` or `[[slug|display]]`.
- The app (`index.dc.html`) is ONE Design Component: template is a thin shell
  (`{{ app }}`); all UI is built in the logic class with `React.createElement` (helper
  `h`) — hash router, pages, and function-components (SpeakButton, VocabLink, PronPractice,
  ExerciseRunner, Flashcards). VocabLink renders inline `[[slug]]` words: hover shows a
  definition popover (word, IPA, Listen, gloss, "Full entry →"); clicking opens the full
  dictionary entry, which shows a contextual "← Back to Lesson N" that restores scroll +
  highlights the word (return context saved in `sessionStorage 'sp:return'`).
- **Notes feature:** two modes, both stored in `LS 'sp:notes'` (array of
  `{id,scope,anchor,title,body,createdAt,updatedAt}`). *General* notes (`scope:'general'`,
  `anchor:null`) are written on the **Notebook** page (nav item). *Anchored* notes
  (`scope:'anchored'`) attach to content via a structural `anchor` — `{lessonId, kind, …}`
  where kind is `block` (`blockIndex`), `row` (`+rowIndex`, vocab tables), or `item`
  (`+itemIndex`, example lists); `anchorKey()` serializes it. Lesson blocks are wrapped in
  `Annotatable` (hover shows a `NoteHandle` pin at top-right; vocab-table rows & example
  items carry inline `NoteHandle`s). The handle opens a fixed-position editor popover
  (view/add/edit/delete). The Notebook lists both modes (filter All/General/In-lessons +
  search); anchored entries link back via `gotoNote()` → sets `this._focusAnchor`, navigates,
  and `componentDidUpdate` scrolls to `[data-note-anchor=…]` + flashes it (uses `setTimeout`,
  NOT rAF — rAF is throttled when the iframe is backgrounded). `isOrphan(anchor)` flags notes
  whose target no longer exists (shown 'detached' in the Notebook). Helper functions live at the BOTTOM of the logic file —
  IMPORTANT: after editing top-level helpers, fully reload the page (hot-reload only
  patches class methods, not newly-added top-level functions).

## UI language
- **THE RULE (keep this invariant):** anything that is *the app talking to the learner* —
  chrome, scaffolding, instruction — is written in **English**. Only the actual *Spanish
  being taught* stays in Spanish. Litmus test: if a learner could be confused by not yet
  understanding it, it's English; if it's the Spanish they're here to learn, it's Spanish.
- **English, always** (instructional, not content): nav, page titles & subtitles, button
  text, form labels, input placeholders; all widget UI (exercise titles + instructions, the
  Check / Try again / Listen / Record buttons, flashcard & pronunciation-practice labels,
  score/status text, empty states, confirmation dialogs); structural table headers (Letter /
  Name / Sounds like, Person / Singular / Plural …); and **callout titles + badges** —
  grammar, cultural, and variant note titles (e.g. "Greeting with a cheek kiss") plus all
  fallback labels. When authoring new content, write these in English from the start.
- **Stays Spanish** (it IS the learning content): vocab words, example sentences,
  conjugation forms, IPA, and the specific Spanish prose targets a learner must acquire.
- **Two deliberate bilingual carve-outs** (by design, not violations of the rule):
  (1) **section headings** use the `N · Spanish — english` convention — Spanish label with
  an English gloss always attached; (2) **lesson titles** follow the progressive helper
  (see below). Everything else obeys the English rule.
- **Lesson titles use progressive Spanish** via `lessonTitles(order,es,en)` / `lessonShort`:
  lessons 1–6 English-led (Spanish as a soft subtitle), 7–13 Spanish-led + English sub,
  14–20 Spanish-only. Use these helpers anywhere a lesson title is shown.

## Authoring content — exact schemas (READ THIS before writing lessons)
Everything below is DATA in `content/*.js`. No app-code changes are needed to add lessons
(only the one-line `<script src>` for each new vocab file, see step 6). Match these shapes
exactly — the renderer is unforgiving about field names.

### Lesson object — `C.lessons["a1-04"] = { ... }` (in `lessons.js`)
Fields, in order: `id` ("a1-04"), `order` (int, GLOBAL running counter — A1 = 1–20, A2
continues 21+, so the progressive-title rule keeps advancing), `level` ("A1"), `slug`
(ascii-kebab), `title` (Spanish), `gloss` (English one-liner — must match the roadmap
entry's title/gloss), `estMinutes` (int), `sources` (array of source ids, see list),
`objectives` (array of English can-do strings), `vocabIndex` (array of dictionary slugs →
"further reading" grid), `blocks` (array, see below), `summary` (array of English bullet
strings — the teal revision box), `exercises` (array, see below).

### Block types (each an object in `blocks[]`, rendered in order)
- `{ type:"heading", text:"3 · Saludos — greetings" }` — convention: `N · Spanish — english`.
- `{ type:"prose", html:"..." }` — English explanation. Inline HTML `<b> <i>` allowed.
  Link a dictionary word with `[[slug]]` or `[[slug|display text]]`.
- `{ type:"grammar", title, html }` — teal-bordered note (title falls back to "Grammar").
- `{ type:"cultural", title, html }` — amber note (falls back to "Cultural note").
- `{ type:"variant", title, la, eu, note }` — THE Latin-America-vs-Spain callout. `la` =
  main track (Latin American), `eu` = European comparison, `note` = neutral footer. Never
  put a LatAm/Spain contrast in plain prose — always this block.
- `{ type:"pronunciation", html?, items:[{ text, ipa, note }] }` — each item gets a Listen button.
- `{ type:"pronpractice", text:"Spanish sentence", note }` — record-and-compare widget.
- `{ type:"table", title?, head:[...], rows:[[...],...] }` — generic table; column 0 is bold.
- `{ type:"vocabtable", title, kind:"core"|"supp", rows:[{ slug|null, word, pron, meaning, register }] }`
  — `kind:"core"` = teal "Core vocabulary" badge, `"supp"` = "Supplementary". `slug` links to
  the dictionary (use `null` for recognition-only words with no entry).
- `{ type:"examples", title?, items:[{ es, en, note? }] }` — Spanish + English pair list, each with Listen.
- `{ type:"collapsible", title, html }` — `<details>` disclosure.
- `{ type:"media", kind, caption }` — striped placeholder for future real media.

### Exercises (`exercises[]`) — wrapper `{ id:"a1-04-exN", kind, title, instructions, items:[...] }`
Answer checking is accent/case/punctuation-insensitive (see `normalize`), but still list a
few accepted variants. Four kinds:
- `kind:"mcq"` — item `{ q, options:[...], answer:<index int>, explain }`.
- `kind:"fill"` — item `{ prompt, answer:["acceptable",...], hint, explain }`.
- `kind:"translate"` — item `{ prompt, direction:"en-es"|"es-en", answer:["...",...], note }`.
- `kind:"flashcards"` — item `{ front:<Spanish>, back:<English> }`.
Keep ~4 items each; aim for one of each kind per lesson (the user's chosen emphasis).

### Dictionary entry — `add("slug", { ... })` (in a `content/vocab-l0X.js`)
Slugs are **ascii, no accents/ñ, kebab-case**, disambiguated when needed (`adios`, `nino`,
`buenos-dias`, `tu-pron`, `el-pron`). Fields: `word` (real spelling, accents OK), `pos`
(part of speech, may be Spanish grammatical term), `gender` (or null), `plural` (or null),
`pron` (IPA in `/…/`), `definition` (English), `register`, `examples:[{es,en}]`,
`etymology`, `synonyms:[]`, `antonyms:[]`, `dialect` (LatAm/Spain usage notes), `family:[]`,
`lessons:["a1-04"]`, `conjugation`: `null` OR `{ label, rows:[["yo","hablo"], ...] }` (verbs;
rows are [person, form], include `tú / vos` and `vosotros` forms). Add an entry for every
word in the lesson's `vocabIndex`.

### Source ids (for `lesson.sources`)
`cefr` · `pcic` · `rae-dle` · `rae-gramatica` · `rae-ortografia` · `rae-dpd` · `dele` ·
`ipa` · `etimologias`. (Defined in `curriculum.js` `C.sources`; shown on the Sources page.)

### Step-by-step to add lesson a1-0X
1. In `curriculum.js` `roadmap`: flip that lesson's `status` to `"available"` (title/gloss
   already there — keep them identical to the lesson object).
2. In `lessons.js`: add `C.lessons["a1-0X"] = { ... }` with the full schema above.
3. Create `content/vocab-l0X.js`: same IIFE wrapper as the others
   (`const C = window.SP_CONTENT = window.SP_CONTENT || {}; const V = C.vocab = C.vocab || {};`
   `function add(slug,e){ e.slug=slug; V[slug]=e; }`), add all entries, and **end the file
   with `document.dispatchEvent(new Event("sp-content-ready"));`** (the app waits for it).
4. Register the new vocab file in the DC `<helmet>` (`index.dc.html`) with a
   `<script src="content/vocab-l0X.js">` tag, alongside the existing ones.
5. The readiness gate in `componentDidMount` keys on `lessons["a1-03"]` & `vocab["ser"]` —
   leave those; no change needed when adding lessons.
6. Fully reload (not hot-reload) and verify the new lesson, its dictionary links, and its
   exercises render and self-check cleanly.

### Quality bar (per the course's locked decisions)
Latin American Spanish is the target; every LatAm/Spain difference goes in a `variant`
block. tú default, usted taught, vos as recognition. Ground objectives in CEFR can-dos and
PCIC sequence; cite sources. Authentic content only — no filler. Lesson titles render via
the progressive helper automatically (don't hardcode title display).

## Status
- DONE: framework + all pages (dashboard, lessons, lesson, vocab index, dictionary,
  exercises, search, sources, about) + light/dark theme + persistence + record-compare.
- DONE: **all 20 A1 lessons (1–20)** fully authored — blocks, dictionary entries (one
  `content/vocab-lNN.js` per lesson, `vocab-l04.js`…`vocab-l20.js`, each registered in the
  `index.dc.html` helmet), exercises and summaries. All roadmap entries are `status: "available"`.
  456 dictionary entries total; every `[[slug]]`/vocabtable/vocabIndex reference resolves.

## Next task (when asked to continue)
The user authors content by asking; **follow the "Authoring content" recipe above** for any
new lesson or level. A1 is complete — the next step is **A2**: add roadmap entries with
`level:"A2"` and continue the global `order` counter at 21+ (the dashboard, lists, search,
dictionary and progressive titles all flow automatically), then author each A2 lesson with a
new `content/vocab-lNN.js` registered in the `index.dc.html` helmet. Always finish by fully
reloading and verifying a clean render.
Always finish by reloading fully and verifying a clean render of the new content.

## Gotchas learned
- Don't put a `sp-fade` opacity animation on the main container — screenshot tooling
  captures it at opacity 0. (Removed.)
- The DC content scripts load async; the app polls + listens for `sp-content-ready`
  before rendering. New `content/*.js` files must dispatch that event at the end.
