import { ezafeLink } from '../../lib/grammar';

const ketab = { fa: 'کتاب', fin: 'ketāb' };
const khūb = { fa: 'خوب', fin: 'khūb' };
const khane = { fa: 'خانه', fin: 'khāne' };
const bozorg = { fa: 'بزرگ', fin: 'bozorg' };
const pa = { fa: 'پا', fin: 'pā' };
const dar = { fa: 'در', fin: 'dar' };
const ali = { fa: 'علی', fin: 'ali' };

export default {
  id: 'ezafe',
  order: 3,
  title: 'The Ezāfe Construction',
  titleFa: 'اضافه',
  summary: 'The single unwritten -e/-ye that links a noun to a following adjective, noun or possessor - the backbone of the Persian noun phrase.',
  sections: [
    {
      heading: 'What it links',
      paragraphs: [
        'The ezāfe is a short linking vowel, -e (or -ye after a vowel sound), spoken between two words but almost never written in the script itself. It is what makes Persian noun phrases work: it links a noun to a describing adjective, a noun to a possessor, and a noun to another noun in apposition - three jobs that would need three different constructions in English, done here by one and the same particle.',
        'Word order is always head-first: the thing being described or possessed comes first, then the ezāfe, then the adjective/possessor. This is the mirror image of English "big house" - Persian says, literally, "house-e big".',
      ],
      examples: [
        { fa: 'کتاب خوب', fin: ezafeLink(ketab, khūb).fin, en: 'the good book (lit. "book-e good")' },
        { fa: 'در خانه', fin: ezafeLink(dar, khane).fin, en: "the house's door / the door of the house" },
        { fa: 'کتاب علی', fin: ezafeLink(ketab, ali).fin, en: "Ali's book" },
      ],
    },
    {
      heading: 'How it is spelled: -e vs -ye',
      paragraphs: [
        'The ezāfe itself decides its own shape from the final letter of the first word, and this is exactly the same rule the possessive enclitic in the previous topic follows:',
        '• After a consonant: a bare, unwritten -e. Nothing is added to the script at all: کتاب خوب looks identical whether you read the ezāfe into it or not.',
        '• After silent ه: a written combining hamze sits over the ه, and the result is pronounced -ye: خانه + بزرگ → خانهٔ بزرگ ("the big house").',
        '• After ا or و: an actual ی is written and pronounced: پا + او... more usefully, دانشجوی خوب ("the good student") inserts that ی because دانشجو ends in و.',
      ],
      examples: [
        { fa: 'خانهٔ بزرگ', fin: ezafeLink(khane, bozorg).fin, en: 'the big house' },
        { fa: 'پای او', fin: ezafeLink(pa, { fa: 'او', fin: 'u' }).fin, en: 'his/her foot' },
      ],
    },
    {
      heading: 'Chaining it',
      paragraphs: [
        'Ezāfe chains freely: each extra noun or adjective just adds another -e/-ye in sequence, still head-first, still right to left in meaning: "the door of the big house" is literally "door-e house-e big".',
      ],
      examples: [{ fa: 'در خانهٔ بزرگ', fin: 'dar-e khāne-ye bozorg', en: 'the door of the big house' }],
    },
  ],
  drills: [
    {
      id: 'ezafe-fill-ketab-khūb',
      type: 'fill',
      prompt: 'Link کتاب (ketāb) and خوب (khūb, "good") with the ezāfe: "the good book".',
      accepted: [ezafeLink(ketab, khūb).fin],
      explanation: `After a consonant the ezāfe is a bare, unwritten -e: ${ezafeLink(ketab, khūb).fa} (${ezafeLink(ketab, khūb).fin}).`,
    },
    {
      id: 'ezafe-fill-khane-bozorg',
      type: 'fill',
      prompt: 'Link خانه (khāne, "house") and بزرگ (bozorg, "big"): "the big house".',
      accepted: [ezafeLink(khane, bozorg).fin],
      explanation: `After silent ه the ezāfe is written as a hamze and pronounced -ye: ${ezafeLink(khane, bozorg).fa} (${ezafeLink(khane, bozorg).fin}).`,
    },
    {
      id: 'ezafe-mcq-shape',
      type: 'mcq',
      prompt: 'Which word, placed right before another, forces the ezāfe to be written as a visible ی?',
      choices: ['کتاب (ketāb)', 'دانشجو (dāneshju)', 'بزرگ (bozorg)', 'خوب (khūb)'],
      correctIndex: 1,
      explanation: 'دانشجو ends in و (a vowel letter), so the ezāfe surfaces as a written ی: دانشجوی خوب.',
    },
    {
      id: 'ezafe-mcq-order',
      type: 'mcq',
      prompt: 'How is "Ali\'s book" ordered in Persian?',
      choices: ['Ali-e book', 'book-e Ali', 'book Ali-e', 'e-book Ali'],
      correctIndex: 1,
      explanation: 'Ezāfe phrases are always head-first: the possessed noun comes first, then -e, then the possessor: کتاب علی (ketāb-e ali).',
    },
    {
      id: 'ezafe-fill-chain',
      type: 'fill',
      prompt: 'Say "the door of the big house" (در + خانه + بزرگ, chaining two ezāfes).',
      accepted: ['dar-e khāne-ye bozorg'],
      explanation: 'Each link adds its own -e/-ye in sequence: در + خانهٔ + بزرگ → در خانهٔ بزرگ (dar-e khāne-ye bozorg).',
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
