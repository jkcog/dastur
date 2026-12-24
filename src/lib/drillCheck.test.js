import { describe, expect, it } from 'vitest';
import { checkDrill, isDrillCorrect, normalizeAnswer } from './drillCheck';

describe('normalizeAnswer', () => {
  it('folds macrons, lowercases, and strips punctuation', () => {
    expect(normalizeAnswer('Ketāb-hā')).toBe('ketabha');
    expect(normalizeAnswer('  mīravam?  ')).toBe('miravam');
  });

  it('treats the usual ways of typing the same word as the same', () => {
    const same = [['khāneh-hā', 'khaneha'], ['khāneh-hā', 'khane ha'], ['mīravīm', 'miraveem'], ['khūb', 'khoob'], ['mī-āyad', 'miyayad'], ['ghadīmī', 'qadimi'], ['کتاب\u200cها', 'کتابها'], ["sarī'-tarīn", 'saritarin']];
    for (const [ours, typed] of same) expect(normalizeAnswer(typed)).toBe(normalizeAnswer(ours));
  });
});

describe('checkDrill: mcq', () => {
  const item = { type: 'mcq', choices: ['a', 'b', 'c'], correctIndex: 1 };

  it('is correct only for the matching index', () => {
    expect(isDrillCorrect(item, 1)).toBe(true);
    expect(isDrillCorrect(item, '1')).toBe(true); // UI can hand back a string
    expect(isDrillCorrect(item, 0)).toBe(false);
    expect(isDrillCorrect(item, undefined)).toBe(false);
  });
});

describe('checkDrill: fill', () => {
  const item = { type: 'fill', accepted: ['ketāb-hā', 'ketabha'] };

  it('accepts any listed variant, tolerant of macrons/case/hyphenation', () => {
    expect(isDrillCorrect(item, 'Ketābhā')).toBe(true);
    expect(isDrillCorrect(item, 'ketab-ha')).toBe(true);
    expect(isDrillCorrect(item, 'ketabi')).toBe(false);
  });

  it('rejects an empty answer', () => {
    expect(isDrillCorrect(item, '')).toBe(false);
    expect(isDrillCorrect(item, '   ')).toBe(false);
  });
});

describe('checkDrill: table', () => {
  const item = {
    type: 'table',
    rows: [
      { person: '1sg', answer: 'miravam' },
      { person: '2sg', answer: 'miravi' },
      { person: '3sg', answer: 'miravad' },
    ],
  };

  it('grades each row individually and reports overall correctness', () => {
    const result = checkDrill(item, { '1sg': 'miravam', '2sg': 'wrong', '3sg': 'miravad' });
    expect(result).toEqual({
      allCorrect: false,
      results: { '1sg': true, '2sg': false, '3sg': true },
    });
  });

  it('is fully correct only when every row matches', () => {
    const answer = { '1sg': 'miravam', '2sg': 'miravi', '3sg': 'miravad' };
    expect(isDrillCorrect(item, answer)).toBe(true);
  });

  it('supports a per-row accepted-variants list', () => {
    const withAccepted = {
      ...item,
      accepted: { '1sg': ['miravam', 'miravam.'], '2sg': ['miravi'], '3sg': ['miravad'] },
    };
    expect(isDrillCorrect(withAccepted, { '1sg': 'miravam.', '2sg': 'miravi', '3sg': 'miravad' })).toBe(true);
  });
});

describe('checkDrill: unknown type', () => {
  it('throws rather than silently grading nothing', () => {
    expect(() => checkDrill({ type: 'nope' }, 'x')).toThrow(/Unknown drill type/);
  });
});
