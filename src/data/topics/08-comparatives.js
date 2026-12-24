import { comparativeForm } from '../../lib/grammar';

const bozorg = { fa: 'بزرگ', fin: 'bozorg' };
const khūb = { fa: 'خوب', fin: 'khūb' };
const sari = { fa: 'سریع', fin: "sarī'" };

export default {
  id: 'comparatives',
  order: 8,
  title: 'Comparing things',
  titleFa: 'صفت تفضیلی و عالی',
  summary: 'Bigger, biggest, better and best.',
  sections: [
    {
      heading: 'Regular: -tar / -tarīn',
      paragraphs: [
        'Comparative ("bigger") and superlative ("biggest") are both formed by a suffix on the end of the adjective. Modern spelling keeps the two parts slightly apart: بزرگ‌تر (bozorg-tar, "bigger"), بزرگ‌ترین (bozorg-tarīn, "biggest").',
        'Most Persian adjectives follow their noun and need the ezāfe: شهر بزرگ (shahr-e bozorg, "the big city"). The superlative breaks that rule. It goes before the noun, as in English, with no ezāfe: بزرگ‌ترین شهر (bozorg-tarīn shahr, "the biggest city").',
      ],
      examples: [
        { fa: `${comparativeForm(bozorg, 'tar').fa} از این`, fin: `${comparativeForm(bozorg, 'tar').fin} az īn`, en: 'bigger than this' },
        { fa: `${comparativeForm(bozorg, 'tarin').fa} شهر`, fin: `${comparativeForm(bozorg, 'tarin').fin} shahr`, en: 'the biggest city' },
      ],
    },
    {
      heading: '"Than": از',
      paragraphs: ['The standard of comparison ("than X") is marked with از (az, "from"): تهران بزرگ‌تر از اصفهان است ("Tehran is bigger than Isfahan").'],
      examples: [{ fa: 'تهران بزرگ‌تر از اصفهان است.', fin: 'tehrān bozorg-tar az esfahān ast.', en: 'Tehran is bigger than Isfahan.' }],
    },
    {
      heading: 'A few suppletive irregulars',
      paragraphs: [
        'A short list of common adjectives do not take the regular suffix predictably from their everyday form - most famously خوب ("good"), whose comparative/superlative بهتر/بهترین (behtar/behtarīn, "better/best") comes from a separate root, the same way English "good" → "better" is not "gooder".',
      ],
      examples: [
        { fa: comparativeForm(khūb, 'tar').fa, fin: comparativeForm(khūb, 'tar').fin, en: 'better' },
        { fa: comparativeForm(khūb, 'tarin').fa, fin: comparativeForm(khūb, 'tarin').fin, en: 'best' },
      ],
    },
  ],
  drills: [
    {
      id: 'comparatives-fill-bozorg-tar',
      type: 'fill',
      prompt: 'Make بزرگ (bozorg, "big") comparative.',
      accepted: [comparativeForm(bozorg, 'tar').fin, comparativeForm(bozorg, 'tar').fa],
      explanation: `Regular suffix: ${comparativeForm(bozorg, 'tar').fa} (${comparativeForm(bozorg, 'tar').fin}).`,
    },
    {
      id: 'comparatives-fill-sari-tarin',
      type: 'fill',
      prompt: 'Make سریع (sarī\', "fast") superlative.',
      accepted: [comparativeForm(sari, 'tarin').fin, comparativeForm(sari, 'tarin').fa],
      explanation: `Regular suffix: ${comparativeForm(sari, 'tarin').fa} (${comparativeForm(sari, 'tarin').fin}).`,
    },
    {
      id: 'comparatives-mcq-khūb',
      type: 'mcq',
      prompt: 'What is the comparative of خوب (khūb, "good")?',
      choices: ['خوب‌تر', 'بهتر', 'خوبترین', 'خوب‌ترین'],
      correctIndex: 1,
      explanation: 'خوب is suppletive: بهتر (behtar), not a regular خوب‌تر.',
    },
    {
      id: 'comparatives-mcq-than',
      type: 'mcq',
      prompt: 'How is "than" expressed in a comparison?',
      choices: ['با (with)', 'از (from)', 'به (to)', 'در (in)'],
      correctIndex: 1,
      explanation: 'از (az) marks the standard of comparison: بزرگ‌تر از ... ("bigger than ...").',
    },
    {
      id: 'comparatives-mcq-order',
      type: 'mcq',
      prompt: 'Where does the superlative go relative to its noun?',
      choices: ['after it, like other adjectives', 'before it, with no ezāfe', 'before it, joined by the ezāfe', 'on either side'],
      correctIndex: 1,
      explanation: 'بزرگ‌ترین شهر ("the biggest city") puts the superlative first. Other adjectives come after the noun: شهر بزرگ.',
    },
  ],
};
