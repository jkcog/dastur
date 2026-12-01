import { toAscii, toMacron } from 'persian-core';

// Every example sentence in this app is authored as Persian script plus a
// hand-written draft romanization that follows persian-core's scheme
// word-for-word (ā/ī/ū macrons, kh/gh/sh/zh/ch digraphs, a/e/o short
// vowels). `toMacron` only aligns a single word at a time (see
// persian-core/src/translit/vowelSlots.js), so a multi-word sentence is
// split on whitespace, aligned word by word, and rejoined - the same thing
// a caller would do by hand, just applied consistently everywhere so the
// whole app's transliteration matches the canonical scheme persian-core
// defines, not an ad hoc one.
//
// Punctuation (ZWNJ aside, which toMacron already strips) and any word that
// doesn't align cleanly falls back to the authored draft for that word only,
// so a single awkward token never breaks the rest of the sentence.
const splitWords = (s) => s.trim().split(/\s+/).filter(Boolean);

/**
 * Canonicalizes one example sentence's romanization against its Persian
 * script, word by word. Returns { macron, ascii } - `ascii` is always
 * derived from the resulting `macron` via persian-core's `toAscii`, so the
 * two stay consistent with each other.
 */
export const canonicalizeExample = (persian, draftRomanization) => {
  const faWords = splitWords(persian);
  const finWords = splitWords(draftRomanization);

  const macronWords = faWords.map((faWord, i) => {
    const draft = finWords[i] ?? '';
    if (!draft) return '';
    // Trailing punctuation (؟ ، .) isn't part of alignment; strip it off
    // both sides before aligning and re-attach the Persian side's
    // punctuation to the result untouched.
    const trailingPunct = faWord.match(/[؟،.!]+$/)?.[0] ?? '';
    const bareFa = faWord.slice(0, faWord.length - trailingPunct.length);
    const bareDraft = draft.replace(/[؟،.!]+$/, '');
    let result;
    try {
      result = toMacron(bareFa, bareDraft);
    } catch {
      // toMacron throws on a character it has no sound table entry for
      // (e.g. punctuation like "→" used in a few side-by-side gloss
      // examples, not a sentence at all) - fall back the same as ok:false.
      result = { ok: false };
    }
    return (result.ok ? result.canonical : bareDraft) + trailingPunct;
  });

  const macron = macronWords.join(' ');
  return { macron, ascii: toAscii(macron) };
};
