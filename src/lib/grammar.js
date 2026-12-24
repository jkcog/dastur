// Pure generation logic for the non-verb topics: the regular plural, the
// ezāfe linking vowel, and the comparative/superlative suffix. Each is a
// real, mostly-exceptionless rule of formal Persian, generated here rather
// than hand-written per example - the same spirit as src/lib/verbs.js.

/**
 * Regular plural: append ها (-hā), joined with a ZWNJ since this suffix
 * attaches to a whole word rather than fusing with its last letter. This
 * is the productive plural for virtually all nouns, animate or not -
 * unlike the more restricted -ān plural, it has no exceptions worth
 * modelling. A handful of Arabic loanwords additionally take an
 * irregular "broken" plural (see src/data/topics/01-nouns.js); those are
 * lexical facts, listed as data rather than generated.
 */
export const pluralize = (noun) => ({
  fa: `${noun.fa}‌ها`,
  fin: `${noun.fin}-hā`,
});

// Which linking form the ezāfe takes depends only on the final letter of
// the word it attaches to.
const ENDS_IN_HE = /ه$/; // silent -e/-eh: خانه
const ENDS_IN_YE = /ی$/; // long ī: صندلی
const ENDS_IN_VOWEL_LETTER = /[آاو]$/; // written long ā/ū: پا, دانشجو

/**
 * The ezāfe suffix to attach to `word` before the noun/adjective/possessor
 * that follows it. Consonant-final words take an unwritten -e (nothing is
 * added to the script, only to the romanization); a word already ending
 * in a vowel sound takes a written -ye, spelled with a combining hamze
 * over a final ه (خانهٔ) or with a plain ی after ا/و (پای).
 */
export const ezafeSuffix = (word) => {
  if (ENDS_IN_HE.test(word.fa)) return { fa: 'ٔ', fin: '-ye' };
  if (ENDS_IN_VOWEL_LETTER.test(word.fa)) return { fa: 'ی', fin: '-ye' };
  if (ENDS_IN_YE.test(word.fa) && /ī$/.test(word.fin)) return { fa: '', fin: '-ye' };
  return { fa: '', fin: '-e' };
};

/** Joins `head` to `modifier` with the correct ezāfe, e.g. ketāb-e khūb. */
export const ezafeLink = (head, modifier) => {
  const suffix = ezafeSuffix(head);
  return {
    fa: `${head.fa}${suffix.fa} ${modifier.fa}`,
    fin: `${head.fin}${suffix.fin} ${modifier.fin}`,
  };
};

// Possessive enclitics, keyed by the same person ids src/lib/verbs.js uses.
const POSSESSIVE_FA = { '1sg': 'م', '2sg': 'ت', '3sg': 'ش', '1pl': 'مان', '2pl': 'تان', '3pl': 'شان' };
const POSSESSIVE_FIN = { '1sg': 'am', '2sg': 'at', '3sg': 'ash', '1pl': 'emān', '2pl': 'etān', '3pl': 'eshān' };

/**
 * Attaches a possessive enclitic (-am/-at/-ash/-emān/-etān/-eshān) to a
 * noun. The attachment follows the same final-letter rule as the ezāfe:
 * a consonant-final noun takes it directly (ketāb+am -> ketābam); a
 * ه-final noun takes it after a ZWNJ, since ه already supplies the vowel
 * (khāneh+am -> khāneh-am, خانه‌ام); a noun ending in the vowel letter ا/و
 * needs an actual glide ی/y before the enclitic, or the two vowels would
 * collide (pā+am -> pāyam, پایم).
 */
export const possessiveForm = (noun, personId) => {
  const sufFa = POSSESSIVE_FA[personId];
  const sufFin = POSSESSIVE_FIN[personId];
  // After a silent ه, my/your/his need a written ا for their vowel (خانه‌ام).
  // Our/your/their drop theirs, so nothing is added (خانه‌مان, khāneh-mān).
  if (ENDS_IN_HE.test(noun.fa) && personId.endsWith('pl')) {
    return { fa: `${noun.fa}\u200c${sufFa}`, fin: `${noun.fin}-${sufFin.slice(1)}` };
  }
  if (ENDS_IN_HE.test(noun.fa)) return { fa: `${noun.fa}‌ا${sufFa}`, fin: `${noun.fin}-${sufFin}` };
  if (ENDS_IN_VOWEL_LETTER.test(noun.fa)) return { fa: `${noun.fa}ی${sufFa}`, fin: `${noun.fin}y${sufFin}` };
  return { fa: `${noun.fa}${sufFa}`, fin: `${noun.fin}${sufFin}` };
};

// A handful of very common adjectives have a suppletive (wholly irregular)
// comparative/superlative rather than the regular -tar/-tarin suffix.
const IRREGULAR_COMPARATIVES = {
  khūb: { tar: { fa: 'بهتر', fin: 'behtar' }, tarin: { fa: 'بهترین', fin: 'behtarīn' } }, // good
  bad: { tar: { fa: 'بدتر', fin: 'badtar' }, tarin: { fa: 'بدترین', fin: 'badtarīn' } }, // bad (regular shape, listed for completeness)
  kam: { tar: { fa: 'کمتر', fin: 'kamtar' }, tarin: { fa: 'کمترین', fin: 'kamtarīn' } }, // little
};

/**
 * Comparative (-tar) or superlative (-tarin) of an adjective. `degree` is
 * 'tar' or 'tarin'. Regular adjectives take the suffix after a ZWNJ,
 * which is the spelling the Persian Academy recommends (بزرگ‌تر); a few common
 * adjectives are suppletive and come from IRREGULAR_COMPARATIVES instead.
 */
export const comparativeForm = (adjective, degree) => {
  const irregular = IRREGULAR_COMPARATIVES[adjective.fin];
  if (irregular) return irregular[degree];
  const suffixFa = degree === 'tarin' ? 'ترین' : 'تر';
  const suffixFin = degree === 'tarin' ? '-tarīn' : '-tar';
  return { fa: `${adjective.fa}\u200c${suffixFa}`, fin: `${adjective.fin}${suffixFin}` };
};
