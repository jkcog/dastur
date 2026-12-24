import { ezafeLink } from '../../lib/grammar';

const ketab = { fa: 'کتاب', fin: 'ketāb' };
const khūb = { fa: 'خوب', fin: 'khūb' };
const khane = { fa: 'خانه', fin: 'khāneh' };
const bozorg = { fa: 'بزرگ', fin: 'bozorg' };
const pa = { fa: 'پا', fin: 'pā' };
const dar = { fa: 'در', fin: 'dar' };
const ali = { fa: 'علی', fin: 'alī' };

export default {
  id: 'ezafe',
  order: 3,
  title: 'The ezāfe',
  titleFa: 'اضافه',
  summary: 'The small -e that joins two words, and is almost never written.',
  sections: [
    {
      heading: 'What it links',
      paragraphs: [
        'The ezāfe is a short linking vowel, -e (or -ye after a vowel sound), spoken between two words but almost never written in the script itself. It is what makes Persian noun phrases work: it links a noun to a describing adjective, a noun to a possessor, and a noun to another noun in apposition - three jobs that would need three different constructions in English, done here by one and the same particle.',
        'Word order is always head-first: the thing being described or possessed comes first, then the ezāfe, then the adjective/possessor. This is the mirror image of English "big house" - Persian says, literally, "house-e big".',
      ],
      examples: [
        { fa: 'کتاب خوب', fin: ezafeLink(ketab, khūb).fin, en: 'the good book (lit. "book-e good")' },
        { fa: 'در خانه', fin: ezafeLink(dar, khane).fin, en: 'the door of the house (written the same as "in the house", dar khāneh)' },
        { fa: 'کتاب علی', fin: ezafeLink(ketab, ali).fin, en: "Ali's book" },
      ],
    },
    {
      heading: 'How it is spelled: -e vs -ye',
      paragraphs: [
        'The ezāfe itself decides its own shape from the final letter of the first word, and this is exactly the same rule the possessive enclitic in the previous topic follows:',
        '• After a consonant: a bare, unwritten -e. Nothing is added to the script at all: کتاب خوب looks identical whether you read the ezāfe into it or not.',
        '• After silent ه: a written combining hamze sits over the ه, and the result is pronounced -ye: خانه + بزرگ → خانهٔ بزرگ ("the big house").',
        '• After ا or و: a real ی is written and pronounced: دانشجوی خوب (dāneshjū-ye khūb, "the good student").',
        '• After ی: nothing is added to the script, but you still say -ye: صندلی خوب (sandalī-ye khūb, "the good chair").',
      ],
      examples: [
        { fa: 'خانهٔ بزرگ', fin: ezafeLink(khane, bozorg).fin, en: 'the big house' },
        { fa: 'پای او', fin: ezafeLink(pa, { fa: 'او', fin: 'ū' }).fin, en: 'his/her foot' },
      ],
    },
    {
      heading: 'Chaining it',
      paragraphs: [
        'Ezāfe chains freely: each extra noun or adjective just adds another -e/-ye in sequence, still head-first, still right to left in meaning: "the door of the big house" is literally "door-e house-e big".',
      ],
      examples: [{ fa: 'در خانهٔ بزرگ', fin: 'dar-e khāneh-ye bozorg', en: 'the door of the big house' }],
    },
  ],
  drills: [
    {
      id: 'ezafe-fill-ketab-khūb',
      type: 'fill',
      prompt: 'Link کتاب (ketāb) and خوب (khūb, "good") with the ezāfe: "the good book".',
      accepted: [ezafeLink(ketab, khūb).fin, ezafeLink(ketab, khūb).fa],
      explanation: `After a consonant the ezāfe is a bare, unwritten -e: ${ezafeLink(ketab, khūb).fa} (${ezafeLink(ketab, khūb).fin}).`,
    },
    {
      id: 'ezafe-fill-khane-bozorg',
      type: 'fill',
      prompt: 'Link خانه (khāneh, "house") and بزرگ (bozorg, "big"): "the big house".',
      accepted: [ezafeLink(khane, bozorg).fin, ezafeLink(khane, bozorg).fa],
      explanation: `After silent ه the ezāfe is written as a hamze and pronounced -ye: ${ezafeLink(khane, bozorg).fa} (${ezafeLink(khane, bozorg).fin}).`,
    },
    {
      id: 'ezafe-mcq-shape',
      type: 'mcq',
      prompt: 'Which word, placed right before another, forces the ezāfe to be written as a visible ی?',
      choices: ['کتاب (ketāb)', 'دانشجو (dāneshjū)', 'بزرگ (bozorg)', 'خوب (khūb)'],
      correctIndex: 1,
      explanation: 'دانشجو ends in و (a vowel letter), so the ezāfe surfaces as a written ی: دانشجوی خوب.',
    },
    {
      id: 'ezafe-mcq-order',
      type: 'mcq',
      prompt: 'How is "Ali\'s book" ordered in Persian?',
      choices: ['Ali-e book', 'book-e Ali', 'book Ali-e', 'e-book Ali'],
      correctIndex: 1,
      explanation: 'Ezāfe phrases are always head-first: the possessed noun comes first, then -e, then the possessor: کتاب علی (ketāb-e alī).',
    },
    {
      id: 'ezafe-fill-chain',
      type: 'fill',
      prompt: 'Say "the door of the big house" (در + خانه + بزرگ, chaining two ezāfes).',
      accepted: ['dar-e khāneh-ye bozorg', 'در خانهٔ بزرگ', 'در خانه‌ی بزرگ', 'در خانه بزرگ'],
      explanation: 'Each link adds its own -e/-ye in sequence: در + خانهٔ + بزرگ → در خانهٔ بزرگ (dar-e khāneh-ye bozorg).',
    },
    {
      id: 'ezafe-mcq-unwritten',
      type: 'mcq',
      prompt: 'In کتاب خوب ("the good book"), how is the ezāfe shown in the Persian script?',
      choices: ['a written ه', 'a written ی', 'a combining hamze', "it isn't written at all"],
      correctIndex: 3,
      explanation: 'After a consonant the ezāfe is purely spoken; the script کتاب خوب gives no visual clue that it is there.',
    },
  ],
};
