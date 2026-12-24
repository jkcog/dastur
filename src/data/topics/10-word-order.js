export default {
  id: 'word-order',
  order: 10,
  title: 'Word order and joining clauses',
  titleFa: 'ترتیب کلمات و جملات موصولی',
  summary: 'The verb waits until the end, and keh hangs one clause on another.',
  sections: [
    {
      heading: 'Basic order: Subject – Object – Verb',
      paragraphs: [
        'Formal Persian is an SOV language: the verb comes last. Where English says "I saw Ali" (S-V-O), Persian says the equivalent of "I Ali saw" (S-O-V): من علی را دیدم.',
        'را (rā) marks a definite direct object (roughly, an object already known from context). An object that is not specific takes no marker: من کتاب می‌خوانم (man ketāb mīkhānam) is "I read books" or "I\'m reading", while من کتاب را خواندم (man ketāb rā khāndam) is "I read the book".',
      ],
      examples: [
        { fa: 'من علی را دیدم.', fin: 'man alī rā dīdam.', en: 'I saw Ali.' },
        { fa: 'او نامه‌ای نوشت.', fin: 'ū nāmeh-ī nevesht.', en: 'He/she wrote a letter.' },
      ],
    },
    {
      heading: 'Flexible, but verb-final',
      paragraphs: [
        'Within that S-O-V frame, Persian word order is otherwise fairly flexible for emphasis - subject and object can shift for focus - but the verb itself virtually always stays at the end of the clause in formal writing.',
      ],
      examples: [{ fa: 'دیروز علی را در دانشگاه دیدم.', fin: 'dīrūz alī rā dar dāneshgāh dīdam.', en: 'Yesterday I saw Ali at the university.' }],
    },
    {
      heading: 'Relative clauses with که',
      paragraphs: [
        'که (keh) introduces a relative clause the same way English "that/which/who" does, attached right after the noun it describes: کتابی که خریدم ("the book that I bought"). که itself never changes form for gender, number or case - it is invariant no matter what it refers to.',
        'که also does double duty as a general subordinating conjunction ("that"), e.g. after verbs of saying or thinking: او گفت که می‌آید ("He/she said that he/she is coming").',
      ],
      examples: [
        { fa: 'کتابی که خریدم خوب بود.', fin: 'ketābī keh kharīdam khūb būd.', en: 'The book that I bought was good.' },
        { fa: 'مردی که آنجا ایستاده است برادر من است.', fin: 'mardī keh ānjā īstādeh ast barādar-e man ast.', en: 'The man who is standing there is my brother.' },
      ],
    },
  ],
  drills: [
    {
      id: 'wordorder-mcq-sov',
      type: 'mcq',
      prompt: 'Where does the verb go in a formal Persian sentence?',
      choices: ['first', 'right after the subject', 'last', 'anywhere; Persian has no fixed order'],
      correctIndex: 2,
      explanation: 'Persian is SOV: Subject, then Object, then the Verb at the end of the clause.',
    },
    {
      id: 'wordorder-mcq-ra',
      type: 'mcq',
      prompt: 'را (rā) marks...',
      choices: ['the subject', 'a definite direct object', 'the indirect object only', 'the verb\'s tense'],
      correctIndex: 1,
      explanation: 'را follows a direct object the speaker treats as definite/already known - a book already referred to, not just "a book" in general.',
    },
    {
      id: 'wordorder-mcq-ke',
      type: 'mcq',
      prompt: 'Which word introduces a relative clause ("...that I bought")?',
      choices: ['را', 'که', 'آیا', 'از'],
      correctIndex: 1,
      explanation: 'که (keh) attaches right after the noun it describes and never changes form.',
    },
    {
      id: 'wordorder-fill-relative',
      type: 'fill',
      prompt: 'Translate "the book that I bought" (کتاب + -ی + که + خریدم).',
      accepted: ['ketābī keh kharīdam', 'کتابی که خریدم'],
      explanation: 'کتابی که خریدم: the -ی (-ī) here does not mean "a". It points forward: "the book, the one that...". Then که attaches the clause.',
    },
    {
      id: 'wordorder-mcq-saythat',
      type: 'mcq',
      prompt: '"He said that he is coming" uses که to mean...',
      choices: ['"who"', '"which"', 'a general subordinator, "that"', 'a question marker'],
      correctIndex: 2,
      explanation: 'که also works as a plain subordinating "that" after verbs like گفت (said): او گفت که می‌آید.',
    },
  ],
};
