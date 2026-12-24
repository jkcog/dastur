// How each topic changes in everyday speech. This is the bridge between Dastur
// (written Persian) and Harf Bezan (spoken Persian).
// Each row is [English, written Persian, how it reads, spoken Persian, how it sounds].

export const SPOKEN = {
  nouns: {
    note: 'Two changes cover most of it. An ā before n or m usually becomes ū, and -hā loses its h.',
    rows: [
      ['house', 'خانه', 'khāneh', 'خونه', 'khūneh'],
      ['bread', 'نان', 'nān', 'نون', 'nūn'],
      ['books', 'کتاب‌ها', 'ketāb-hā', 'کتابا', 'ketābā'],
    ],
  },
  pronouns: {
    note: 'Ū and ānhā give way to ūn and ūnā. On a noun, -at and -ash become -et and -esh.',
    rows: [
      ['he, she', 'او', 'ū', 'اون', 'ūn'],
      ['they', 'آنها', 'ānhā', 'اونا', 'ūnā'],
      ['his or her book', 'کتابش', 'ketābash', 'کتابش', 'ketābesh'],
      ['our book', 'کتابمان', 'ketābemān', 'کتابمون', 'ketābemūn'],
    ],
  },
  ezafe: {
    note: 'The link itself never changes. Only the words around it do.',
    rows: [
      ['my book', 'کتاب من', 'ketāb-e man', 'کتاب من', 'ketāb-e man'],
      ['our house', 'خانهٔ ما', 'khāneh-ye mā', 'خونه‌ی ما', 'khūneh-ye mā'],
    ],
  },
  present: {
    note: 'Common verbs shrink in the middle, and three endings soften: -ad to -eh, -īd to -īn, -and to -an.',
    rows: [
      ['I go', 'می‌روم', 'mīravam', 'می‌رم', 'mīram'],
      ['he or she goes', 'می‌رود', 'mīravad', 'می‌ره', 'mīreh'],
      ['I want', 'می‌خواهم', 'mīkhāham', 'می‌خوام', 'mīkhām'],
      ['I say', 'می‌گویم', 'mīgūyam', 'می‌گم', 'mīgam'],
      ['he or she comes', 'می‌آید', 'mī-āyad', 'میاد', 'miyād'],
    ],
  },
  past: {
    note: 'The past barely changes. The same endings soften, and āmadan becomes ūmadan.',
    rows: [
      ['I went', 'رفتم', 'raftam', 'رفتم', 'raftam'],
      ['they went', 'رفتند', 'raftand', 'رفتن', 'raftan'],
      ['you saw', 'دیدید', 'dīdīd', 'دیدین', 'dīdīn'],
      ['I came', 'آمدم', 'āmadam', 'اومدم', 'ūmadam'],
    ],
  },
  'future-perfect': {
    note: 'Nobody says khāham in conversation. The present does the job, usually with a time word.',
    rows: [
      ['I will go tomorrow', 'فردا خواهم رفت', 'fardā khāham raft', 'فردا می‌رم', 'fardā mīram'],
      ['he or she has gone', 'رفته است', 'rafteh ast', 'رفته', 'rafteh'],
    ],
  },
  negation: {
    note: 'Not is made in exactly the same way. It goes on the spoken form of the verb.',
    rows: [
      ['I don’t go', 'نمی‌روم', 'nemīravam', 'نمی‌رم', 'nemīram'],
      ['I can’t', 'نمی‌توانم', 'nemītavānam', 'نمی‌تونم', 'nemītūnam'],
      ['he or she didn’t come', 'نیامد', 'nayāmad', 'نیومد', 'nayūmad'],
    ],
  },
  comparatives: {
    note: 'Ast shrinks to -eh on the end of the word, and “than this” likes to come first.',
    rows: [
      ['It’s better', 'بهتر است', 'behtar ast', 'بهتره', 'behtareh'],
      ['It’s bigger than this', 'بزرگ‌تر از این است', 'bozorg-tar az īn ast', 'از این بزرگ‌تره', 'az īn bozorg-tareh'],
    ],
  },
  questions: {
    note: 'Āyā disappears. Your voice does its work, by rising at the end.',
    rows: [
      ['Are you coming?', 'آیا می‌آیید؟', 'āyā mī-āyīd?', 'میاین؟', 'miyāyn?'],
      ['What do you want?', 'چه می‌خواهید؟', 'cheh mīkhāhīd?', 'چی می‌خواین؟', 'chī mīkhāyn?'],
      ['Where is it?', 'کجا است؟', 'kojā ast?', 'کجاست؟', 'kojāst?'],
    ],
  },
  'word-order': {
    note: 'Rā becomes ro, or just -o. The verb still likes the end, but a place often slips in after it.',
    rows: [
      ['I saw Ali', 'علی را دیدم', 'alī rā dīdam', 'علی رو دیدم', 'alī ro dīdam'],
      ['I bought the book', 'کتاب را خریدم', 'ketāb rā kharīdam', 'کتابو خریدم', 'ketābo kharīdam'],
      ['I went home', 'به خانه رفتم', 'beh khāneh raftam', 'رفتم خونه', 'raftam khūneh'],
    ],
  },
};
