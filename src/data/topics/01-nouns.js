import { pluralize } from '../../lib/grammar';

const ketab = { fa: 'کتاب', fin: 'ketāb' };
const ketabPlural = pluralize(ketab);
const khane = { fa: 'خانه', fin: 'khāneh' };
const khanePlural = pluralize(khane);

export default {
  id: 'nouns',
  order: 1,
  title: 'Nouns and plurals',
  titleFa: 'اسم و جمع',
  summary: 'Say one book or many. Persian has no word for “the”.',
  sections: [
    {
      heading: 'No articles the way English has them',
      paragraphs: [
        'Persian has no word for "the". A bare noun is understood as definite from context: کتاب on its own means "the book" when context makes it clear, or just "book" in general statements.',
        'Indefiniteness is marked instead, in one of two ways: with یک ("one") before the noun, یک کتاب (yek ketāb), or with -ی (-ī) on the end of it, کتابی (ketābī). Both mean "a book". The -ī form belongs to writing. Using both together, یک کتابی, is a habit of speech.',
      ],
      examples: [
        { fa: 'کتاب در خانه است.', fin: 'ketāb dar khāneh ast.', en: 'The book is in the house.' },
        { fa: 'او یک کتاب خرید.', fin: 'ū yek ketāb kharīd.', en: 'He/she bought a book.' },
        { fa: 'دیروز کتابی دیدم که خیلی قدیمی بود.', fin: 'dīrūz ketābī dīdam keh kheylī ghadīmī būd.', en: 'Yesterday I saw a (certain) book that was very old.' },
      ],
    },
    {
      heading: 'The regular plural: -hā',
      paragraphs: [
        'Almost every Persian noun pluralizes the same way: add ها (-hā), joined to the word with a ZWNJ (a non-joining hyphen-like space in the script, shown as ‌ here). This works for people, objects and abstractions alike - there is no grammatical gender and no noun class to worry about.',
        `${ketab.fa} ("book") → ${ketabPlural.fa} (${ketabPlural.fin}, "books"). ${khane.fa} ("house") → ${khanePlural.fa} (${khanePlural.fin}, "houses").`,
      ],
      examples: [
        { fa: 'دانشجوها درس می‌خوانند.', fin: 'dāneshjū-hā dars mīkhānand.', en: 'The students study.' },
        { fa: 'شهرهای ایران بزرگ‌اند.', fin: 'shahr-hāye īrān bozorgand.', en: "Iran's cities are big." },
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
      accepted: ['ketāb-hā', 'کتاب‌ها'],
      explanation: 'Regular plural: just add -hā, joined with a ZWNJ: کتاب‌ها (ketāb-hā).',
    },
    {
      id: 'nouns-plural-khane',
      type: 'fill',
      prompt: 'Make خانه (khāneh, "house") plural.',
      accepted: ['khāneh-hā', 'خانه‌ها'],
      explanation: 'The -hā plural attaches the same way regardless of the final letter: خانه‌ها (khāneh-hā).',
    },
    {
      id: 'nouns-mcq-article',
      type: 'mcq',
      prompt: 'Which of these means "a book"?',
      choices: ['کتاب‌ها', 'یک کتاب', 'این کتاب', 'کتابم'],
      correctIndex: 1,
      explanation: 'یک کتاب (yek ketāb) is "a book". کتاب‌ها is "books", این کتاب is "this book" and کتابم is "my book".',
    },
    {
      id: 'nouns-mcq-broken1',
      type: 'mcq',
      prompt: 'Which of these is the Arabic plural of خبر (khabar, "news item")?',
      choices: ['خبرها', 'اخبار', 'خبرین', 'خبرات'],
      correctIndex: 1,
      explanation: 'خبر takes the Arabic broken plural اخبار (akhbār), which has also become the ordinary word for "the news".',
    },
    {
      id: 'nouns-mcq-broken2',
      type: 'mcq',
      prompt: 'What is the broken plural of استاد (ostād, "professor")?',
      choices: ['استادها', 'اساتید', 'استادم', 'استادی'],
      correctIndex: 1,
      explanation: 'استاد → اساتید (asātid) is the inherited Arabic plural, still common in formal register alongside استادها.',
    },
    {
      id: 'nouns-fill-definite',
      type: 'fill',
      prompt: 'Translate "The book is in the house." using no word for "the".',
      accepted: ['ketāb dar khāneh ast', 'کتاب در خانه است'],
      explanation: 'A bare noun (کتاب on its own) is read as definite from context - Persian has no separate word for "the".',
    },
  ],
};
