# Dastur · دستور

A formal Persian grammar reference and drill app. Each topic explains a piece of grammar with Persian-script examples and canonical romanization, then checks what you've learned with scored drills - multiple choice, fill-in-the-blank, and full conjugation tables.

- 10 topics, in a suggested learning order: nouns & plurals, pronouns & possession, the ezāfe construction, present tense, past tense, future & perfect tenses, negation, comparatives & superlatives, question formation, and word order & relative clauses.
- Every drill gives immediate right/wrong feedback with a short grammatical explanation, not just a score.
- Conjugation tables, plurals, possessives and the ezāfe aren't hand-typed - they're generated from a verb's stem or a noun's last letter by the same rules a grammar book would state, so the app can't drift out of sync with itself.
- Progress (attempted/correct/mastered) is tracked per topic and saved in your browser.

**[Try it live](https://jkcog.github.io/dastur/)**

## Screenshots

<p>
  <img src="screenshots/topic-list.png" width="32%" alt="The ten-topic learning path, each card showing its progress">
  <img src="screenshots/lesson.png" width="32%" alt="A lesson page explaining the ezāfe construction, with a worked example">
  <img src="screenshots/drill-feedback.png" width="32%" alt="A fill-in-the-blank drill showing wrong-answer feedback with an explanation">
</p>

## Using it

| What                  | How                                                          |
| --------------------- | ------------------------------------------------------------- |
| Pick a topic          | Tap any card on the home screen - they're in a suggested order, but open in any order you like |
| Read the grammar      | The **Learn** tab: explanation, then Persian-script examples with romanization and an English gloss |
| Practise              | The **Drill** tab: answer each question, get checked, read the explanation, move on |
| Answer a conjugation table | Fill in every person's form, then **Check all** - each cell is graded individually |
| Track progress        | The badge on each topic card shows attempted/correct, or "Mastered" once you've answered enough drills accurately |
| Reset a topic         | "Reset this topic's progress" at the bottom of its Drill tab |

Romanization follows the canonical scheme from [persian-core](https://github.com/jkcog/persian-core) (ā/ī/ū macrons, kh/gh/sh/zh/ch digraphs) - every example sentence in the app is run through persian-core's `toMacron`/`toAscii` rather than typed in a one-off spelling, so it stays consistent with the rest of the Persian Learning Center.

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
- `src/lib/drillCheck.js` - scores the three drill shapes (mcq/fill/table) against a learner's answer.
- `src/lib/progress.js`, `src/hooks/useProgress.js` - reads and writes progress to `localStorage` under `dastur_progress`, shaped `{ [topicId]: { attempted, correct, mastered } }`. This exact key and shape is what lets the Persian Learning Center gateway site show cross-app progress.
- `src/lib/canonicalize.js` - runs an example sentence's authored romanization through persian-core's `toMacron` word by word, falling back to the authored draft for any word that doesn't align (a compound form like a plural or an ezāfe link, already built in the canonical scheme by `grammar.js`/`verbs.js` themselves).
- `src/data/topics/*.js` - the ten topics' content and drills.
- `src/components/` - the UI: topic list, a topic's Learn/Drill tabs, and the three drill types.

## Limits

- Covers ten core grammar topics; it doesn't attempt the subjunctive mood, the passive voice, compound verbs, or the full range of Arabic broken-plural patterns - a handful of common examples stand in for the pattern rather than an exhaustive list.
- Fill-in-the-blank answers are checked as romanization text (macron-folded, case-insensitive), not as free Persian-script input - there's no Persian keyboard in the app.
- Drill content is hand-curated for ~10 topics rather than drawn from a large corpus, so each topic has a handful of worked examples and drills rather than hundreds.
- No audio - this app is about the grammar and the script, not pronunciation. [harf-bezan](https://github.com/jkcog/harf-bezan) has recorded audio for its colloquial lessons.

## See also

[harf-bezan](https://github.com/jkcog/harf-bezan) teaches colloquial, spoken Persian through short sentence patterns with audio - want-to, who, present/future, past, questions, and must/need. Dastur is its complement: formal, written Persian, explained systematically with conjugation tables and checked drills rather than exposure and self-rating. Both draw their vocabulary and romanization from the shared [persian-core](https://github.com/jkcog/persian-core) library, part of the same Persian Learning Center.

## Credit

Built on [persian-core](https://github.com/jkcog/persian-core) for romanization and lexicon data. Project pattern (build tooling, CI, deploy) follows [noghteh](https://github.com/jkcog/noghteh), the alphabet-trainer sibling app.
