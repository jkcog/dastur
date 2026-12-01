// Scoring logic for the three drill shapes a topic can contain. Each drill
// item is plain data (see src/data/topics/*.js); these functions take an
// item and a learner's answer and return whether it was right, independent
// of any UI.

// Romanization answers are typed without macrons on an ordinary keyboard, so
// comparisons are done on a normalized form: lowercased, macrons folded to
// their plain vowel, ZWNJ/whitespace collapsed, punctuation ignored.
const FOLD_MACRON = { ā: 'a', ī: 'i', ū: 'u' };

export const normalizeAnswer = (s) =>
  String(s ?? '')
    .trim()
    .toLowerCase()
    .replace(/[āīū]/g, (ch) => FOLD_MACRON[ch])
    .replace(/[‌\s]+/g, ' ')
    .replace(/[؟?.،,!]/g, '')
    .trim();

/** 'mcq': item.correctIndex is the index into item.choices. */
const checkMcq = (item, answer) => Number(answer) === item.correctIndex;

/**
 * 'fill': a fill-in-the-blank or short free-text answer. item.accepted is
 * an array of acceptable strings (any script/romanization variant the
 * author wants to allow); matches after normalizeAnswer on both sides.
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
      : normalizeAnswer(got) === normalizeAnswer(row.answer);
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
