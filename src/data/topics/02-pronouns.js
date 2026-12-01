import { PERSONS } from '../../lib/verbs';
import { possessiveForm } from '../../lib/grammar';

const ketab = { fa: 'کتاب', fin: 'ketāb' };
const khane = { fa: 'خانه', fin: 'khāne' };
const pa = { fa: 'پا', fin: 'pā' };

const ketabForms = Object.fromEntries(PERSONS.map((p) => [p.id, possessiveForm(ketab, p.id)]));

export default {
  id: 'pronouns',
  order: 2,
  title: 'Pronouns & Possession',
  titleFa: 'ضمایر و مالکیت',
  summary: 'The six personal pronouns, and the possessive enclitics attached directly to the noun they modify.',
  sections: [
    {
      heading: 'Personal pronouns',
      paragraphs: [
        'Formal Persian distinguishes six persons, with no separate word for "it" (او covers he/she/it) and شما doing double duty as both plural "you" and the polite singular "you" - the same way "vous" works in French.',
      ],
      examples: PERSONS.map((p) => ({ fa: p.pronounFa, fin: p.pronounFin, en: p.label })),
    },
    {
      heading: 'Possessive enclitics',
      paragraphs: [
        'Rather than a separate possessive word ("my", "your"...), formal Persian attaches a short enclitic directly onto the noun: -am (my), -at (your, sg.), -ash (his/her/its), -emān (our), -etān (your, pl./formal), -eshān (their).',
        'The attachment follows the noun\'s last letter: a consonant takes it directly (کتابم, ketābam, "my book"); a word ending in silent ه needs a written ا to carry the enclitic\'s vowel (خانه‌ام, khāne-am, "my house"); a word ending in ا or و needs an actual glide ی before it (پایم, pāyam, "my foot").',
        'This is the same mechanism (and the same instinct for "what sound bridges these two vowels") as the ezāfe in the next topic - well worth noticing once, here, before it reappears there.',
      ],
      examples: [
        { fa: `${ketabForms['1sg'].fa}`, fin: ketabForms['1sg'].fin, en: 'my book' },
        { fa: `${ketabForms['2sg'].fa}`, fin: ketabForms['2sg'].fin, en: 'your (sg.) book' },
        { fa: `${ketabForms['3pl'].fa}`, fin: ketabForms['3pl'].fin, en: 'their book' },
      ],
    },
    {
      heading: 'An independent alternative: مال',
      paragraphs: [
        'For emphasis, or when the possessor needs to be named as a full phrase, formal Persian can instead use مال ("belonging to") plus an independent pronoun or the ezāfe: این کتاب مال من است ("This book is mine"). The enclitic forms above remain the default, more compact choice.',
      ],
      examples: [{ fa: 'این خانه مال ماست.', fin: 'in khāne māl-e māst.', en: 'This house belongs to us / is ours.' }],
    },
  ],
  drills: [
    {
      id: 'pronouns-mcq-shoma',
      type: 'mcq',
      prompt: 'شما (shomā) can mean...',
      choices: ['only "you" plural', 'only the polite "you" singular', 'both: plural "you", and polite singular "you"', 'only "we"'],
      correctIndex: 2,
      explanation: 'شما covers plural "you" and the respectful/formal singular "you", the same way French "vous" does.',
    },
    {
      id: 'pronouns-fill-ketabam',
      type: 'fill',
      prompt: 'Say "my book" (کتاب + 1sg possessive).',
      accepted: [ketabForms['1sg'].fin],
      explanation: `A consonant-final noun takes the enclitic directly: ${ketabForms['1sg'].fa} (${ketabForms['1sg'].fin}).`,
    },
    {
      id: 'pronouns-fill-khaneam',
      type: 'fill',
      prompt: 'Say "my house" (خانه + 1sg possessive).',
      accepted: [possessiveForm(khane, '1sg').fin],
      explanation: `After silent ه, the enclitic's vowel needs a written ا carrier: ${possessiveForm(khane, '1sg').fa} (${possessiveForm(khane, '1sg').fin}).`,
    },
    {
      id: 'pronouns-fill-paam',
      type: 'fill',
      prompt: 'Say "my foot" (پا + 1sg possessive).',
      accepted: [possessiveForm(pa, '1sg').fin],
      explanation: `پا ends in a vowel letter, so a glide ی/y is inserted before the enclitic: ${possessiveForm(pa, '1sg').fa} (${possessiveForm(pa, '1sg').fin}).`,
    },
    {
      id: 'pronouns-mcq-eshan',
      type: 'mcq',
      prompt: 'Which enclitic means "their"?',
      choices: ['-emān', '-etān', '-eshān', '-ash'],
      correctIndex: 2,
      explanation: '-eshān ("their") pairs with آنها, the same way -ash ("his/her/its") pairs with او.',
    },
    {
      id: 'pronouns-table',
      type: 'table',
      prompt: 'Complete every possessive form of کتاب (ketāb, "book") - e.g. "my book", "your book"...',
      rows: PERSONS.map((p) => ({ person: p.id, label: `${p.label}'s book`, answer: possessiveForm(ketab, p.id).fin })),
      explanation: 'Every enclitic attaches directly to a consonant-final noun like کتاب, with no glide needed.',
    },
  ],
};
