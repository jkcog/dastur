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
    expect(table.map((r) => r.fin)).toEqual(['mīravam', 'mīravī', 'mīravad', 'mīravīm', 'mīravīd', 'mīravand']);
    expect(table.map((r) => r.fa)).toEqual(['می‌روم', 'می‌روی', 'می‌رود', 'می‌رویم', 'می‌روید', 'می‌روند']);
  });

  it('inserts the y glide for a vowel-final stem (āmadan, stem ā) and hyphenates mi-', () => {
    const table = generatePresentTable(amadan);
    expect(table.map((r) => r.fin)).toEqual([
      'mī-āyam',
      'mī-āyī',
      'mī-āyad',
      'mī-āyīm',
      'mī-āyīd',
      'mī-āyand',
    ]);
    expect(table[2].fa).toBe('می‌آید'); // he/she comes
  });

  it('negates with nemi-/نمی‌', () => {
    const table = generatePresentTable(raftan, { negative: true });
    expect(table[0].fin).toBe('nemīravam');
    expect(table[0].fa).toBe('نمی‌روم');
  });
});

describe('generatePastTable', () => {
  it('conjugates the simple past with a zero ending for 3sg', () => {
    const table = generatePastTable(raftan);
    expect(table.map((r) => r.fin)).toEqual(['raftam', 'raftī', 'raft', 'raftīm', 'raftīd', 'raftand']);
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
      'khāhī raft',
      'khāhad raft',
      'khāhīm raft',
      'khāhīd raft',
      'khāhand raft',
    ]);
    expect(table[1].fa).toBe('خواهی رفت');
  });
});

describe('generatePerfectTable', () => {
  it('keeps the participle fixed and conjugates only the enclitic "to be"', () => {
    const table = generatePerfectTable(raftan);
    expect(table.map((r) => r.fin)).toEqual([
      'rafteh-am',
      'rafteh-ī',
      'rafteh ast',
      'rafteh-īm',
      'rafteh-īd',
      'rafteh-and',
    ]);
    expect(table[2].fa).toBe('رفته است');
  });
});
