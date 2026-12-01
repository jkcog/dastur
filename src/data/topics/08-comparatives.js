import { comparativeForm } from '../../lib/grammar';

const bozorg = { fa: 'بزرگ', fin: 'bozorg' };
const khūb = { fa: 'خوب', fin: 'khūb' };
const sari = { fa: 'سریع', fin: 'sari' };

export default {
  id: 'comparatives',
  order: 8,
  title: 'Comparatives & Superlatives',
  titleFa: 'صفت تفضیلی و عالی',
  summary: 'The regular -tar (comparative) and -tarin (superlative) suffixes, plus a few suppletive irregulars.',
  sections: [
    {
      heading: 'Regular: -tar / -tarin',
      paragraphs: [
        'Comparative ("bigger") and superlative ("biggest") are both formed by a suffix directly on the adjective, fused to the stem rather than joined with a ZWNJ: بزرگ‌تر (bozorg-tar, "bigger"), بزرگ‌ترین (bozorg-tarin, "biggest").',
        'The superlative, unlike English, precedes the noun it modifies rather than following it, and still takes the ezāfe when used attributively: بزرگ‌ترین شهر (bozorg-tarin shahr, "the biggest city") - the superlative itself needs no extra marking, it is simply placed before the noun.',
      ],
      examples: [
        { fa: `${comparativeForm(bozorg, 'tar').fa} از این`, fin: `${comparativeForm(bozorg, 'tar').fin} az in`, en: 'bigger than this' },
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
        'A short list of common adjectives do not take the regular suffix predictably from their everyday form - most famously خوب ("good"), whose comparative/superlative بهتر/بهترین (behtar/behtarin, "better/best") comes from a separate root, the same way English "good" → "better" is not "gooder".',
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
      accepted: [comparativeForm(bozorg, 'tar').fin],
      explanation: `Regular suffix: ${comparativeForm(bozorg, 'tar').fa} (${comparativeForm(bozorg, 'tar').fin}).`,
    },
    {
      id: 'comparatives-fill-sari-tarin',
      type: 'fill',
      prompt: 'Make سریع (sari, "fast") superlative.',
      accepted: [comparativeForm(sari, 'tarin').fin],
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
      choices: ['after, like English', 'before, with no extra marking needed', 'before, but only with ezāfe reversed', 'either order, freely'],
      correctIndex: 1,
      explanation: 'بزرگ‌ترین شهر ("the biggest city") puts the superlative first, unlike English.',
    },
  ],
};
