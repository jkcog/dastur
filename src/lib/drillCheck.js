// Scoring logic for the three drill shapes a topic can contain. Each drill
// item is plain data (see src/data/topics/*.js); these functions take an
// item and a learner's answer and return whether it was right, independent
// of any UI.

// Answers are typed on an ordinary keyboard, so both sides are folded to the
// same plain form: no macrons, oo and ee for ū and ī, final -eh or -e, and no
// spaces, hyphens or joiners. Persian script works too.
export const normalizeAnswer = (s) =>
  String(s ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/ā/g, 'a')
    .replace(/ī|ee/g, 'i')
    .replace(/ū|oo/g, 'u')
    .replace(/q/g, 'gh')
    .replace(/eh(?![a-z])/g, 'e')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[\u200c\s\-'’؟?.،,!]/g, '')
    .replace(/iya/g, 'ia');

/** 'mcq': item.correctIndex is the index into item.choices. */
const checkMcq = (item, answer) => Number(answer) === item.correctIndex;

/**
 * 'fill': a fill-in-the-blank or short free-text answer. item.accepted is
 * an array of acceptable strings, in Latin letters or Persian. Matches after
 * normalizeAnswer on both sides.
 */
const checkFill = (item, answer) => {
  const normalized = normalizeAnswer(answer);
  if (!normalized) return false;
  return item.accepted.some((candidate) => normalizeAnswer(candidate) === normalized);
};

/**
 * 'table': a conjugation-table drill with one blank per person. item.rows
 * is [{ person, answer }]; `answer` is { [person]: string } collected from
 * the table's inputs. Returns per-row correctness plus an overall boolean,
 * since a table is graded cell-by-cell in the UI but still counts as one
 * attempt for progress purposes.
 */
const checkTable = (item, answer) => {
  const results = {};
  let allCorrect = true;
  for (const row of item.rows) {
    const got = answer?.[row.person] ?? '';
    const ok = item.accepted
      ? (item.accepted[row.person] ?? [row.answer]).some(
          (candidate) => normalizeAnswer(candidate) === normalizeAnswer(got),
        )
      : [row.answer, row.fa].some((right) => right && normalizeAnswer(right) === normalizeAnswer(got));
    results[row.person] = ok;
    if (!ok) allCorrect = false;
  }
  return { allCorrect, results };
};

/**
 * Checks one drill item against a learner's answer. Returns a boolean for
 * 'mcq'/'fill', or { allCorrect, results } for 'table' (table rows are
 * reported individually so the UI can mark each cell, while `allCorrect`
 * is what feeds progress tracking).
 */
export const checkDrill = (item, answer) => {
  switch (item.type) {
    case 'mcq':
      return checkMcq(item, answer);
    case 'fill':
      return checkFill(item, answer);
    case 'table':
      return checkTable(item, answer);
    default:
      throw new Error(`Unknown drill type: ${item.type}`);
  }
};

/** True/false outcome of checkDrill, collapsing the 'table' shape too. */
export const isDrillCorrect = (item, answer) => {
  const result = checkDrill(item, answer);
  return typeof result === 'boolean' ? result : result.allCorrect;
};
