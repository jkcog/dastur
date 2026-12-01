export default {
  id: 'questions',
  order: 9,
  title: 'Question Formation',
  titleFa: 'ساختن جمله پرسشی',
  summary: 'Yes/no questions with آیا (or none at all), question words in their normal sentence position, and rising intonation in writing-adjacent speech.',
  sections: [
    {
      heading: 'Yes/no questions: آیا, or nothing at all',
      paragraphs: [
        'The most formal way to ask a yes/no question is to place آیا (āyā) at the very start of the sentence, leaving everything else - including word order - exactly as in a statement: آیا او می‌رود؟ ("Does he/she go?").',
        'آیا is often dropped even in fairly formal writing, leaving just the question mark (؟) and rising intonation (in speech) to mark the question: او می‌رود؟ means the same thing.',
      ],
      examples: [
        { fa: 'آیا او به مدرسه می‌رود؟', fin: 'āyā u be madrese miravad؟', en: 'Does he/she go to school?' },
        { fa: 'او به مدرسه می‌رود؟', fin: 'u be madrese miravad؟', en: 'He/she goes to school?' },
      ],
    },
    {
      heading: 'Question words stay in place',
      paragraphs: [
        'Persian does not front question words the way English does ("Where are you going?" fronts "where"). A question word simply fills the slot the answer would fill, and the rest of the sentence keeps its normal word order: کجا می‌روی؟ is literally "Where are-you-going?", with کجا sitting where a place adverb normally would.',
        'The core question words: چی/چه (chi/che, "what"), کی (ki, "who"), کجا (kojā, "where"), کِی (key, "when" - note the short e, distinct from کی "who"), چرا (cherā, "why"), چطور (chetor, "how"), کدام (kodām, "which").',
      ],
      examples: [
        { fa: 'چه می‌خوانید؟', fin: 'che mikhānid؟', en: 'What are you reading?' },
        { fa: 'کی می‌آیید؟', fin: 'key miāyid؟', en: 'When are you (pl./formal) coming? (spelled the same as کی "who" - context tells them apart)' },
        { fa: 'چرا نمی‌آید؟', fin: 'cherā nemiāyad؟', en: "Why isn't he/she coming?" },
      ],
    },
  ],
  drills: [
    {
      id: 'questions-mcq-ayaplace',
      type: 'mcq',
      prompt: 'Where does آیا go in a yes/no question?',
      choices: ['at the very end', 'right before the verb', 'at the very start of the sentence', 'it replaces the verb'],
      correctIndex: 2,
      explanation: 'آیا opens the sentence; everything after it keeps ordinary statement word order: آیا او می‌رود؟',
    },
    {
      id: 'questions-mcq-kojaword',
      type: 'mcq',
      prompt: 'Which word means "where"?',
      choices: ['کِی', 'کجا', 'کی', 'کدام'],
      correctIndex: 1,
      explanation: 'کجا (kojā) is "where". کی (ki) is "who"; کِی (key, short e) is "when"; کدام is "which".',
    },
    {
      id: 'questions-mcq-kivskey',
      type: 'mcq',
      prompt: '"Who is coming?" and "When is he/she coming?" are distinguished by...',
      choices: [
        'word order alone',
        'کی (ki, "who") vs کِی (key, "when") - a short vowel difference only',
        'they are not distinguished; context alone decides',
        'adding آیا to one of them',
      ],
      correctIndex: 1,
      explanation: 'کی "who" and کِی "when" are a minimal pair, differing only in a short vowel the script leaves unwritten.',
    },
    {
      id: 'questions-fill-order',
      type: 'fill',
      prompt: 'Translate "What are you reading?" (چه/che fills the object slot).',
      accepted: ['che mikhānid', 'che mikhāni'],
      explanation: 'چه sits exactly where the object would go, with the rest of the sentence in normal order: چه می‌خوانید؟',
    },
    {
      id: 'questions-mcq-noayaa',
      type: 'mcq',
      prompt: 'Is آیا required to ask a yes/no question?',
      choices: ['Yes, always', 'No - a question mark and intonation alone can do it', 'Only in the past tense', 'Only with negative verbs'],
      correctIndex: 1,
      explanation: 'آیا is optional, even in writing; او می‌رود؟ is a perfectly good question without it.',
    },
  ],
};
