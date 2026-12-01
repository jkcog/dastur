import { pluralize } from '../../lib/grammar';

const ketab = { fa: 'کتاب', fin: 'ketāb' };
const ketabPlural = pluralize(ketab);
const khane = { fa: 'خانه', fin: 'khāne' };
const khanePlural = pluralize(khane);

export default {
  id: 'nouns',
  order: 1,
  title: 'Nouns & Plurals',
  titleFa: 'اسم و جمع',
  summary: 'The regular -hā plural, a few Arabic broken plurals, and how (in)definiteness is marked.',
  sections: [
    {
      heading: 'No articles the way English has them',
      paragraphs: [
        'Persian has no word for "the". A bare noun is understood as definite from context: کتاب on its own means "the book" when context makes it clear, or just "book" in general statements.',
        'Indefiniteness is marked instead - most plainly with the number یک ("one") before the noun, often together with the enclitic -ی after it: یک کتابی ("a [certain] book"). In formal writing, یک alone (without -ی) is the more neutral, more common way to say "a book".',
      ],
      examples: [
        { fa: 'کتاب در خانه است.', fin: 'ketāb dar khāne ast.', en: 'The book is in the house.' },
        { fa: 'او یک کتاب خرید.', fin: 'u yek ketāb kharid.', en: 'He/she bought a book.' },
        { fa: 'دیروز کتابی دیدم که خیلی قدیمی بود.', fin: 'dīruz ketābi didam ke kheyli qadimi bud.', en: 'Yesterday I saw a (certain) book that was very old.' },
      ],
    },
    {
      heading: 'The regular plural: -hā',
      paragraphs: [
        'Almost every Persian noun pluralizes the same way: add ها (-hā), joined to the word with a ZWNJ (a non-joining hyphen-like space in the script, shown as ‌ here). This works for people, objects and abstractions alike - there is no grammatical gender and no noun class to worry about.',
        `${ketab.fa} ("book") → ${ketabPlural.fa} (${ketabPlural.fin}, "books"). ${khane.fa} ("house") → ${khanePlural.fa} (${khanePlural.fin}, "houses").`,
      ],
      examples: [
        { fa: 'دانشجوها درس می‌خوانند.', fin: 'dāneshju-hā dars mikhānand.', en: 'The students study.' },
        { fa: 'شهرهای ایران بزرگ‌اند.', fin: 'shahr-hāye irān bozorgand.', en: "Iran's cities are big." },
      ],
    },
    {
      heading: 'Arabic "broken" plurals',
      paragraphs: [
        'A layer of vocabulary borrowed from Arabic keeps its original Arabic plural pattern instead of taking -hā. These are not productive (you cannot derive them from a rule) - they have to be learned per word, and in modern formal Persian most can also just take the regular -hā plural as an alternative. Three common ones:',
      ],
      examples: [
        { fa: 'کتاب → کتب', fin: 'ketāb → kotob', en: 'book(s) [also: ketāb-hā]' },
        { fa: 'خبر → اخبار', fin: 'khabar → akhbār', en: 'news item(s) [akhbār is also the normal word for "the news"]' },
        { fa: 'استاد → اساتید', fin: 'ostād → asātid', en: 'professor(s) [also: ostād-hā]' },
      ],
    },
  ],
  drills: [
    {
      id: 'nouns-plural-ketab',
      type: 'fill',
      prompt: 'Make کتاب (ketāb, "book") plural.',
      accepted: ['ketāb-hā', 'ketābhā'],
      explanation: 'Regular plural: just add -hā, joined with a ZWNJ: کتاب‌ها (ketāb-hā).',
    },
    {
      id: 'nouns-plural-khane',
      type: 'fill',
      prompt: 'Make خانه (khāne, "house") plural.',
      accepted: ['khāne-hā', 'khānehā'],
      explanation: 'The -hā plural attaches the same way regardless of the final letter: خانه‌ها (khāne-hā).',
    },
    {
      id: 'nouns-mcq-article',
      type: 'mcq',
      prompt: 'How would you say "a book" (one, non-specific) most neutrally in formal writing?',
      choices: ['کتاب‌ها', 'یک کتاب', 'کتابی', 'الکتاب'],
      correctIndex: 1,
      explanation: 'یک کتاب (yek ketāb) is the plain, neutral way to say "a book". کتابی adds a slight "a certain..." nuance, and Persian has no word like Arabic "al-".',
    },
    {
      id: 'nouns-mcq-broken1',
      type: 'mcq',
      prompt: 'What is the (Arabic-pattern) plural of خبر (khabar, "news item")?',
      choices: ['خبرها', 'اخبار', 'خبرین', 'خبرات'],
      correctIndex: 1,
      explanation: 'خبر takes the Arabic broken plural اخبار (akhbār), which has also become the ordinary word for "the news".',
    },
    {
      id: 'nouns-mcq-broken2',
      type: 'mcq',
      prompt: 'What is the broken plural of استاد (ostād, "professor")?',
      choices: ['استادها', 'استادان', 'اساتید', 'استادین'],
      correctIndex: 2,
      explanation: 'استاد → اساتید (asātid) is the inherited Arabic plural, still common in formal register alongside استادها.',
    },
    {
      id: 'nouns-fill-definite',
      type: 'fill',
      prompt: 'Translate "The book is in the house." using no word for "the".',
      accepted: ['ketāb dar khāne ast'],
      explanation: 'A bare noun (کتاب on its own) is read as definite from context - Persian has no separate word for "the".',
    },
  ],
};
