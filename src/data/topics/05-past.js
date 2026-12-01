import { PERSONS, derivePastStem, generatePastTable } from '../../lib/verbs';

const raftan = { infinitive: { fa: 'رفتن', fin: 'raftan' } };
const khordan = { infinitive: { fa: 'خوردن', fin: 'khordan' } };
const didan = { infinitive: { fa: 'دیدن', fin: 'didan' }, presentStem: { fa: 'بین', fin: 'bin' } };

const raftanPast = generatePastTable(raftan);
const khordanPast = generatePastTable(khordan);
const didanPast = generatePastTable(didan);

export default {
  id: 'past',
  order: 5,
  title: 'Past Tense',
  titleFa: 'زمان گذشته',
  summary: 'The past stem (regular: infinitive minus -an), with the personal endings attached directly - no mi- prefix.',
  sections: [
    {
      heading: 'Shape: past stem + ending (no prefix)',
      paragraphs: [
        'The simple past is the one tense where the formation really is regular and predictable: strip the infinitive\'s final -an/ن, and what remains is the past stem, for essentially every verb in the language.',
        'رفتن (raftan, "to go") → رفت (raft). خوردن (khordan, "to eat") → خورد (khord). دیدن (didan, "to see") → دید (did). There is no mi- prefix in the simple past, and the third person singular takes no personal ending at all - the bare past stem already is "he/she/it [verb]-ed".',
      ],
      examples: [
        { fa: raftanPast[0].fa, fin: raftanPast[0].fin, en: 'I went' },
        { fa: raftanPast[2].fa, fin: raftanPast[2].fin, en: 'he/she went' },
        { fa: khordanPast[3].fa, fin: khordanPast[3].fin, en: 'we ate' },
      ],
    },
    {
      heading: 'Why the present stem still matters',
      paragraphs: [
        'The simple past never uses the present stem - but the present stem is exactly what you need to recognize a verb\'s infinitive when you only know its present stem from a dictionary entry or a conjugated form elsewhere, so the two stems are always worth learning as a pair: دیدن, pres. بین (bin), past دید (did).',
      ],
      examples: [{ fa: didanPast[1].fa, fin: didanPast[1].fin, en: 'you (sg.) saw' }],
    },
  ],
  drills: [
    {
      id: 'past-fill-raftan-1sg',
      type: 'fill',
      prompt: 'Conjugate رفتن (raftan, "to go") for من (man, "I") in the simple past.',
      accepted: [raftanPast[0].fin],
      explanation: `Past stem رفت (raft) + -am: ${raftanPast[0].fa} (${raftanPast[0].fin}).`,
    },
    {
      id: 'past-fill-khordan-3sg',
      type: 'fill',
      prompt: 'Conjugate خوردن (khordan, "to eat") for او (u, "he/she") in the simple past.',
      accepted: [khordanPast[2].fin],
      explanation: `3sg takes no ending at all: the bare past stem خورد (khord) already means "he/she ate".`,
    },
    {
      id: 'past-mcq-derive',
      type: 'mcq',
      prompt: 'How do you get the past stem of a Persian verb from its infinitive?',
      choices: [
        'it has to be memorized, like the present stem',
        'strip the final -an/ن - this works for almost every verb',
        'double the last consonant',
        'add -ید to the present stem',
      ],
      correctIndex: 1,
      explanation: 'Unlike the present stem, the past stem is fully regular: infinitive minus -an/ن.',
    },
    {
      id: 'past-mcq-ending',
      type: 'mcq',
      prompt: 'What personal ending does the 3rd person singular past take?',
      choices: ['-ad', '-i', 'no ending at all', '-and'],
      correctIndex: 2,
      explanation: 'The bare past stem (e.g. رفت, raft) already is the full 3sg past form - no ending is added.',
    },
    {
      id: 'past-table-didan',
      type: 'table',
      prompt: 'Complete the full simple-past paradigm of دیدن (didan, "to see").',
      rows: PERSONS.map((p, i) => ({ person: p.id, label: `${p.pronounFin} (${p.label})`, answer: didanPast[i].fin })),
      explanation: `Past stem ${derivePastStem(didan.infinitive).fin} (did) + personal ending, with no ending at all for 3sg.`,
    },
  ],
};
