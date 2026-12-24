import { generatePastTable, generatePresentTable } from '../../lib/verbs';

const raftan = { infinitive: { fa: 'رفتن', fin: 'raftan' }, presentStem: { fa: 'رو', fin: 'rav' } };
const khordan = { infinitive: { fa: 'خوردن', fin: 'khordan' }, presentStem: { fa: 'خور', fin: 'khor' } };

const raftanPresentNeg = generatePresentTable(raftan, { negative: true });
const raftanPastNeg = generatePastTable(raftan, { negative: true });
const khordanPresentNeg = generatePresentTable(khordan, { negative: true });

export default {
  id: 'negation',
  order: 7,
  title: 'Saying no',
  titleFa: 'منفی کردن',
  summary: 'na- in front of the verb, or nemī- in the present.',
  sections: [
    {
      heading: 'One prefix, two shapes',
      paragraphs: [
        'Persian negates a verb by prefixing it, not by adding a separate word like English "not". In the present tense, na- fuses with the mī- prefix into نمی‌ (nemī-), placed before the stem exactly where می‌ was: می‌روم ("I go") → نمی‌روم ("I don\'t go").',
        'In the simple past (which has no mī- prefix to begin with), the same na- attaches directly to the past stem: رفتم ("I went") → نرفتم ("I didn\'t go").',
      ],
      examples: [
        { fa: raftanPresentNeg[0].fa, fin: raftanPresentNeg[0].fin, en: "I don't go / am not going" },
        { fa: raftanPastNeg[0].fa, fin: raftanPastNeg[0].fin, en: "I didn't go" },
      ],
    },
    {
      heading: 'It carries through every person, and every other tense',
      paragraphs: [
        'The same prefix negates every person of the paradigm, and the same logic extends to the future (نخواهم رفت, nakhāham raft, "I will not go" - na- lands on خواه-, not on the past stem) and the present perfect (نرفته‌ام, narafteh-am, "I have not gone" - na- lands on the participle).',
      ],
      examples: [
        { fa: khordanPresentNeg[2].fa, fin: khordanPresentNeg[2].fin, en: "he/she doesn't eat" },
        { fa: 'نخواهم رفت.', fin: 'nakhāham raft.', en: "I will not go." },
      ],
    },
  ],
  drills: [
    {
      id: 'negation-fill-present',
      type: 'fill',
      prompt: 'Negate می‌روم (mīravam, "I go").',
      accepted: [raftanPresentNeg[0].fin, raftanPresentNeg[0].fa],
      explanation: `na- + mī- fuses to نمی‌ (nemī-): ${raftanPresentNeg[0].fa} (${raftanPresentNeg[0].fin}).`,
    },
    {
      id: 'negation-fill-past',
      type: 'fill',
      prompt: 'Negate رفتم (raftam, "I went").',
      accepted: [raftanPastNeg[0].fin, raftanPastNeg[0].fa],
      explanation: `na- attaches directly, with no mī- involved: ${raftanPastNeg[0].fa} (${raftanPastNeg[0].fin}).`,
    },
    {
      id: 'negation-mcq-present-shape',
      type: 'mcq',
      prompt: 'How is the present tense negated?',
      choices: ['a separate word نه before the verb', 'نمی‌ (na- + mī- fused) before the stem', 'a suffix -na after the verb', 'the verb is left unchanged; only intonation shows it'],
      correctIndex: 1,
      explanation: 'na- and mī- are both prefixes competing for the same slot, and formal Persian fuses them into one: نمی‌.',
    },
    {
      id: 'negation-mcq-future',
      type: 'mcq',
      prompt: 'In the future tense ("I will not go"), where does na- attach?',
      choices: ['to خواه- (the auxiliary)', 'to رفت (the past stem)', 'to both', 'nowhere; use a different word'],
      correctIndex: 0,
      explanation: 'نخواهم رفت (nakhāham raft): na- lands on the conjugated auxiliary, and the bare past stem that follows is unaffected either way.',
    },
    {
      id: 'negation-mcq-khordan',
      type: 'mcq',
      prompt: '"He/she doesn\'t eat" is...',
      choices: khordanPresentNeg.map((r) => r.fin).slice(0, 4),
      correctIndex: 2,
      explanation: `3sg of خوردن, negative: ${khordanPresentNeg[2].fa} (${khordanPresentNeg[2].fin}).`,
    },
  ],
};
