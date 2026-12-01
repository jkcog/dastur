import { describe, expect, it } from 'vitest';
import {
  derivePastStem,
  generateFutureTable,
  generatePastTable,
  generatePerfectTable,
  generatePresentTable,
} from './verbs';

const raftan = {
  infinitive: { fa: 'رفتن', fin: 'raftan' },
  presentStem: { fa: 'رو', fin: 'rav' },
  gloss: 'to go',
};

const amadan = {
  infinitive: { fa: 'آمدن', fin: 'āmadan' },
  presentStem: { fa: 'آ', fin: 'ā' },
  gloss: 'to come',
};

describe('derivePastStem', () => {
  it.each([
    [{ fa: 'رفتن', fin: 'raftan' }, { fa: 'رفت', fin: 'raft' }],
    [{ fa: 'خوردن', fin: 'khordan' }, { fa: 'خورد', fin: 'khord' }],
    [{ fa: 'نوشتن', fin: 'neveshtan' }, { fa: 'نوشت', fin: 'nevesht' }],
    [{ fa: 'آمدن', fin: 'āmadan' }, { fa: 'آمد', fin: 'āmad' }],
  ])('strips the infinitive -an/ن from %o to get %o', (infinitive, expected) => {
    expect(derivePastStem(infinitive)).toEqual(expected);
  });
});

describe('generatePresentTable', () => {
  it('conjugates a regular consonant-stem verb (raftan, stem rav)', () => {
    const table = generatePresentTable(raftan);
    expect(table.map((r) => r.fin)).toEqual(['miravam', 'miravi', 'miravad', 'miravim', 'miravid', 'miravand']);
    expect(table.map((r) => r.fa)).toEqual(['می‌روم', 'می‌روی', 'می‌رود', 'می‌رویم', 'می‌روید', 'می‌روند']);
  });

  it('inserts the y glide for a vowel-final stem (āmadan, stem ā) and hyphenates mi-', () => {
    const table = generatePresentTable(amadan);
    expect(table.map((r) => r.fin)).toEqual([
      'mi-āyam',
      'mi-āyi',
      'mi-āyad',
      'mi-āyim',
      'mi-āyid',
      'mi-āyand',
    ]);
    expect(table[2].fa).toBe('می‌آید'); // he/she comes
  });

  it('negates with nemi-/نمی‌', () => {
    const table = generatePresentTable(raftan, { negative: true });
    expect(table[0].fin).toBe('nemiravam');
    expect(table[0].fa).toBe('نمی‌روم');
  });
});

describe('generatePastTable', () => {
  it('conjugates the simple past with a zero ending for 3sg', () => {
    const table = generatePastTable(raftan);
    expect(table.map((r) => r.fin)).toEqual(['raftam', 'rafti', 'raft', 'raftim', 'raftid', 'raftand']);
    expect(table[2]).toMatchObject({ person: '3sg', fin: 'raft', fa: 'رفت' });
  });

  it('negates with a plain na- (not nemi-)', () => {
    const table = generatePastTable(raftan, { negative: true });
    expect(table[0].fin).toBe('naraftam');
    expect(table[0].fa).toBe('نرفتم');
  });
});

describe('generateFutureTable', () => {
  it('conjugates khāh- and leaves the past stem bare (no personal ending)', () => {
    const table = generateFutureTable(raftan);
    expect(table.map((r) => r.fin)).toEqual([
      'khāham raft',
      'khāhi raft',
      'khāhad raft',
      'khāhim raft',
      'khāhid raft',
      'khāhand raft',
    ]);
    expect(table[1].fa).toBe('خواهی رفت');
  });
});

describe('generatePerfectTable', () => {
  it('keeps the participle fixed and conjugates only the enclitic "to be"', () => {
    const table = generatePerfectTable(raftan);
    expect(table.map((r) => r.fin)).toEqual([
      'rafte-am',
      'rafte-i',
      'rafte-ast',
      'rafte-im',
      'rafte-id',
      'rafte-and',
    ]);
    expect(table[2].fa).toBe('رفته‌است');
  });
});
