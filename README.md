# Dastur · دستور

Written Persian, in ten topics. Each one explains a rule, shows how people really say it, then lets you try it and marks your answers.

- **Written and spoken, side by side.** Every topic ends with the same words as they are said: mīravam in a book, mīram in a conversation. Tap either to hear it.
- Answers can be typed in plain Latin letters (khaneha, khooneh) or in Persian.
- Verb tables, plurals, possessives and the ezāfe are worked out from rules in the code, not typed by hand.
- Progress is saved in your browser.

**[Try it live](https://jkcog.github.io/dastur/)**

## Screenshots

<p>
  <img src="screenshots/topic-list.png" width="32%" alt="Written mīravam above spoken mīram, then the list of topics">
  <img src="screenshots/lesson.png" width="32%" alt="The same words written and spoken">
  <img src="screenshots/drill-feedback.png" width="32%" alt="An answer marked right, with the reason">
</p>

## Run it locally

```
npm install
npm run dev       # http://localhost:5173/dastur/
npm run test      # vitest, watch mode
npm run test:ci   # vitest, single run
npm run lint
npm run build
```

## Layout

- `src/lib/verbs.js`, `src/lib/grammar.js` - pure generation logic: conjugation tables (present/past/future/perfect, each with negation), the regular plural, the ezāfe linking vowel, possessive enclitics, and comparatives/superlatives. These are generated from a stem or a word's final letter, not hand-written per form.
- `src/data/spoken.js` - how each topic changes in everyday speech.
- `src/lib/drillCheck.js` - marks an answer. It folds spelling differences (oo, ū and u are the same) before comparing.
- `src/lib/clip.js`, `scripts/clip-list.mjs` - recordings are named after how the words sound, and made with persian-core's `voice/speak.py`.
- `src/look.css` - the look shared by all the tools. Keep it the same in each repo.
- `src/lib/progress.js`, `src/hooks/useProgress.js` - reads and writes progress to `localStorage` under `dastur_progress`, shaped `{ [topicId]: { attempted, correct, mastered } }`. This exact key and shape is what lets the Persian Learning Center gateway site show cross-app progress.
- `src/lib/canonicalize.js` - runs an example sentence's authored romanization through persian-core's `toMacron` word by word, falling back to the authored draft for any word that doesn't align (a compound form like a plural or an ezāfe link, already built in the canonical scheme by `grammar.js`/`verbs.js` themselves).
- `src/data/topics/*.js` - the ten topics' content and drills.
- `src/components/` - the UI: topic list, a topic's Learn/Drill tabs, and the three drill types.

## Limits

- Covers ten core grammar topics; it doesn't attempt the subjunctive mood, the passive voice, compound verbs, or the full range of Arabic broken-plural patterns - a handful of common examples stand in for the pattern rather than an exhaustive list.
- Drill content is hand-curated for ~10 topics rather than drawn from a large corpus, so each topic has a handful of worked examples and drills rather than hundreds.
- The voice is computer generated. No native speaker has checked the recordings or the text.

## Credit

Built on [persian-core](https://github.com/jkcog/persian-core) for romanization and lexicon data. Project pattern (build tooling, CI, deploy) follows [noghteh](https://github.com/jkcog/noghteh), the alphabet-trainer sibling app.
