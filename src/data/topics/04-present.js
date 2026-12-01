import { PERSONS, generatePresentTable } from '../../lib/verbs';

const raftan = { infinitive: { fa: 'رفتن', fin: 'raftan' }, presentStem: { fa: 'رو', fin: 'rav' }, gloss: 'to go' };
const neveshtan = { infinitive: { fa: 'نوشتن', fin: 'neveshtan' }, presentStem: { fa: 'نویس', fin: 'nevis' }, gloss: 'to write' };
const amadan = { infinitive: { fa: 'آمدن', fin: 'āmadan' }, presentStem: { fa: 'آ', fin: 'ā' }, gloss: 'to come' };

const raftanTable = generatePresentTable(raftan);
const neveshtanTable = generatePresentTable(neveshtan);
const amadanTable = generatePresentTable(amadan);

export default {
  id: 'present',
  order: 4,
  title: 'Present Tense',
  titleFa: 'زمان حال',
  summary: 'The mi- prefix, the present stem (memorized, not derived), and the six personal endings.',
  sections: [
    {
      heading: 'Shape: mi- + present stem + ending',
      paragraphs: [
        'The formal present indicative is built from three pieces, always in this order: the prefix می‌ (mi-), the present stem of the verb, and a personal ending that agrees with the subject.',
        'The present stem is the one piece that cannot be predicted from the infinitive and simply has to be learned per verb - رفتن ("to go") has the present stem رو (rav), nothing like the infinitive at all, while نوشتن ("to write") has the much more guessable نویس (nevis).',
        'The six personal endings are the same six endings used throughout the verb system: -am, -i, -ad, -im, -id, -and, for من/تو/او/ما/شما/آنها respectively.',
      ],
      examples: [
        { fa: raftanTable[0].fa, fin: raftanTable[0].fin, en: 'I go / I am going' },
        { fa: raftanTable[2].fa, fin: raftanTable[2].fin, en: 'he/she goes / is going' },
        { fa: neveshtanTable[3].fa, fin: neveshtanTable[3].fin, en: 'we write / are writing' },
      ],
    },
    {
      heading: 'One tense, two English meanings',
      paragraphs: [
        'Persian does not grammatically separate "I go" (habitual) from "I am going" (in progress) the way English does - both are just می‌روم. Context (or a time adverb) tells you which is meant.',
      ],
      examples: [
        { fa: 'هر روز به دانشگاه می‌روم.', fin: 'har ruz be dāneshgāh miravam.', en: 'I go to university every day.' },
        { fa: 'الان به دانشگاه می‌روم.', fin: 'alān be dāneshgāh miravam.', en: 'I am going to university right now.' },
      ],
    },
    {
      heading: 'A vowel-initial stem: آمدن',
      paragraphs: [
        'When the present stem itself starts with a vowel - آمدن\'s stem is just آ (ā) - the mi- prefix and the stem meet two vowels back to back. Persian bridges them with a glide ی/y rather than letting them collide: می‌آیم (mi-āyam), not a bare "mi-am".',
      ],
      examples: [{ fa: amadanTable[2].fa, fin: amadanTable[2].fin, en: 'he/she comes / is coming' }],
    },
  ],
  drills: [
    {
      id: 'present-fill-raftan-1sg',
      type: 'fill',
      prompt: 'Conjugate رفتن (raftan, "to go") for من (man, "I") in the present.',
      accepted: [raftanTable[0].fin],
      explanation: `mi- + stem رو (rav) + -am: ${raftanTable[0].fa} (${raftanTable[0].fin}).`,
    },
    {
      id: 'present-fill-neveshtan-2pl',
      type: 'fill',
      prompt: 'Conjugate نوشتن (neveshtan, "to write") for شما (shomā, "you pl./formal") in the present.',
      accepted: [neveshtanTable[4].fin],
      explanation: `mi- + stem نویس (nevis) + -id: ${neveshtanTable[4].fa} (${neveshtanTable[4].fin}).`,
    },
    {
      id: 'present-mcq-stem',
      type: 'mcq',
      prompt: 'The present stem of a verb is...',
      choices: [
        'always the infinitive minus -an/ن',
        'always identical to the past stem',
        'unpredictable, and has to be learned per verb',
        'always the first syllable of the infinitive',
      ],
      correctIndex: 2,
      explanation: 'Unlike the past stem (regularly the infinitive minus -an), the present stem is not derivable - compare رفتن\'s رو with نوشتن\'s نویس.',
    },
    {
      id: 'present-mcq-amadan',
      type: 'mcq',
      prompt: 'How is "he/she comes" said, from آمدن (stem آ, ā)?',
      choices: ['می‌امد', 'می‌آید', 'میاد', 'می‌آد'],
      correctIndex: 1,
      explanation: 'The vowel-initial stem آ takes a glide ی before the vowel-initial ending: می‌آید (mi-āyad), not a bare run-together form.',
    },
    {
      id: 'present-table-raftan',
      type: 'table',
      prompt: 'Complete the full present-tense paradigm of رفتن (raftan, "to go").',
      rows: PERSONS.map((p, i) => ({ person: p.id, label: `${p.pronounFin} (${p.label})`, answer: raftanTable[i].fin })),
      explanation: 'می‌ + رو (rav) + personal ending, unchanged across all six persons.',
    },
  ],
};
