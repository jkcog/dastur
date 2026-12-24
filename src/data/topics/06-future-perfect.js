import { PERSONS, generateFutureTable, generatePerfectTable } from '../../lib/verbs';

const raftan = { infinitive: { fa: 'رفتن', fin: 'raftan' } };
const neveshtan = { infinitive: { fa: 'نوشتن', fin: 'neveshtan' } };

const raftanFuture = generateFutureTable(raftan);
const raftanPerfect = generatePerfectTable(raftan);
const neveshtanPerfect = generatePerfectTable(neveshtan);

export default {
  id: 'future-perfect',
  order: 6,
  title: 'Future and perfect',
  titleFa: 'زمان آینده و ماضی نقلی',
  summary: '“I will go” and “I have gone”, as they look in print.',
  sections: [
    {
      heading: 'Simple future: خواهد + bare past stem',
      paragraphs: [
        'Formal written Persian has a dedicated future tense, rarely used in speech (where the present tense or دارد + present usually covers it) but standard in formal writing: the auxiliary خواه- (khāh-), conjugated for person, followed by the bare past stem - which itself never changes or takes an ending.',
        'خواهم رفت (khāham raft) is literally "I-will go", with رفت staying in its bare 3sg-past shape no matter who the subject is.',
      ],
      examples: [
        { fa: raftanFuture[0].fa, fin: raftanFuture[0].fin, en: 'I will go' },
        { fa: raftanFuture[3].fa, fin: raftanFuture[3].fin, en: 'we will go' },
      ],
    },
    {
      heading: 'Present perfect: participle + enclitic "to be"',
      paragraphs: [
        'The present perfect (ماضی نقلی) reports a past event as still relevant now - "I have gone", not just "I went". It is built from the past participle (past stem + ه, -eh) plus the enclitic forms of "to be": -am, -ī, ast, -īm, -īd, -and.',
        'Note that 3sg uses است (ast) in full, not a short enclitic - رفته است (rafteh ast) "he/she has gone" - while every other person attaches its enclitic directly to the participle.',
      ],
      examples: [
        { fa: raftanPerfect[0].fa, fin: raftanPerfect[0].fin, en: 'I have gone' },
        { fa: raftanPerfect[2].fa, fin: raftanPerfect[2].fin, en: 'he/she has gone' },
        { fa: neveshtanPerfect[3].fa, fin: neveshtanPerfect[3].fin, en: 'we have written' },
      ],
    },
  ],
  drills: [
    {
      id: 'future-fill-raftan-1sg',
      type: 'fill',
      prompt: 'Say "I will go" (آینده of رفتن).',
      accepted: [raftanFuture[0].fin, raftanFuture[0].fa],
      explanation: `خواهم (khāham) + bare past stem رفت (raft), unchanged: ${raftanFuture[0].fa} (${raftanFuture[0].fin}).`,
    },
    {
      id: 'future-mcq-paststem',
      type: 'mcq',
      prompt: 'In the future tense, does the past stem after خواهد ever take a personal ending?',
      choices: ['Yes, always', 'Yes, but only for 3rd person', 'No, it always stays bare', 'Only in the negative'],
      correctIndex: 2,
      explanation: 'All agreement is carried by خواه-; the past stem that follows it never changes: خواهیم رفت, خواهید رفت, etc.',
    },
    {
      id: 'perfect-fill-raftan-1pl',
      type: 'fill',
      prompt: 'Say "we have gone" (ماضی نقلی of رفتن).',
      accepted: [raftanPerfect[3].fin, raftanPerfect[3].fa],
      explanation: `Participle رفته (rafteh) + enclitic -īm: ${raftanPerfect[3].fa} (${raftanPerfect[3].fin}).`,
    },
    {
      id: 'perfect-mcq-3sg',
      type: 'mcq',
      prompt: 'How does the present perfect mark 3rd person singular?',
      choices: ['-ad, like the present', 'an enclitic -ash', 'است (ast), spelled out', 'no marking at all'],
      correctIndex: 2,
      explanation: 'Every other person attaches a short enclitic (-am, -ī, -īm, -īd, -and); 3sg alone uses است (ast) rather than a short enclitic.',
    },
    {
      id: 'future-perfect-table',
      type: 'table',
      prompt: 'Complete the future-tense paradigm of نوشتن (neveshtan, "to write").',
      rows: PERSONS.map((p, i) => ({
        person: p.id,
        label: `${p.pronounFin} (${p.label})`,
        answer: generateFutureTable(neveshtan)[i].fin, fa: generateFutureTable(neveshtan)[i].fa,
      })),
      explanation: 'خواه- conjugated for person, followed by the bare past stem نوشت (nevesht).',
    },
  ],
};
