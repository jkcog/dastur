export default {
  id: 'questions',
  order: 9,
  title: 'Questions',
  titleFa: 'ساختن جمله پرسشی',
  summary: 'āyā, or nothing at all, and where question words go.',
  sections: [
    {
      heading: 'Yes/no questions: آیا, or nothing at all',
      paragraphs: [
        'The most formal way to ask a yes/no question is to place آیا (āyā) at the very start of the sentence, leaving everything else - including word order - exactly as in a statement: آیا او می‌رود؟ ("Does he/she go?").',
        'آیا is often dropped even in fairly formal writing, leaving just the question mark (؟) and rising intonation (in speech) to mark the question: او می‌رود؟ means the same thing.',
      ],
      examples: [
        { fa: 'آیا او به مدرسه می‌رود؟', fin: 'āyā ū beh madreseh mīravad؟', en: 'Does he/she go to school?' },
        { fa: 'او به مدرسه می‌رود؟', fin: 'ū beh madreseh mīravad؟', en: 'He/she goes to school?' },
      ],
    },
    {
      heading: 'Question words stay in place',
      paragraphs: [
        'Persian does not front question words the way English does ("Where are you going?" fronts "where"). A question word simply fills the slot the answer would fill, and the rest of the sentence keeps its normal word order: کجا می‌روی؟ is literally "Where are-you-going?", with کجا sitting where a place adverb normally would.',
        'The core question words: چه (cheh, formal) or چی (chī), both ("what"), کی (kī, "who"), کجا (kojā, "where"), کِی (key, "when" - rhymes with "day", and is usually spelled exactly like کی "who"), چرا (cherā, "why"), چطور (chetor, "how"), کدام (kodām, "which").',
      ],
      examples: [
        { fa: 'چه می‌خوانید؟', fin: 'cheh mīkhānīd؟', en: 'What are you reading?' },
        { fa: 'کی می‌آیید؟', fin: 'key mī-āyīd؟', en: 'When are you (pl./formal) coming? (spelled the same as کی "who" - context tells them apart)' },
        { fa: 'چرا نمی‌آید؟', fin: 'cherā nemī-āyad؟', en: "Why isn't he/she coming?" },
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
      explanation: 'کجا (kojā) is "where". کی (kī) is "who"; کِی (key) is "when"; کدام is "which".',
    },
    {
      id: 'questions-mcq-kivskey',
      type: 'mcq',
      prompt: '"Who is coming?" and "When is he/she coming?" are distinguished by...',
      choices: [
        'word order alone',
        'how they are said: kī ("who") and key ("when"). The spelling is usually the same',
        'they are not distinguished; context alone decides',
        'adding آیا to one of them',
      ],
      correctIndex: 1,
      explanation: 'کی is kī when it means "who" and key when it means "when". Writers can add a small mark, کِی, to show "when", but usually leave it to context.',
    },
    {
      id: 'questions-fill-order',
      type: 'fill',
      prompt: 'Translate "What are you reading?" (چه, cheh, fills the object slot).',
      accepted: ['cheh mīkhānīd', 'cheh mīkhānī', 'چه می‌خوانید', 'چه می‌خوانی', 'chī mīkhānīd', 'chī mīkhānī'],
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
