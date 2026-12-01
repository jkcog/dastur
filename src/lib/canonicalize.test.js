import { describe, expect, it } from 'vitest';
import { canonicalizeExample } from './canonicalize';

describe('canonicalizeExample', () => {
  it('canonicalizes a single word via persian-core toMacron/toAscii', () => {
    // Authored drafts already use the macron scheme (ā/ī/ū) themselves -
    // toMacron's job here is mostly normalizing a detail like final
    // silent-ه, which canonically is always -eh, not -e.
    const { macron, ascii } = canonicalizeExample('خانه', 'khāne');
    expect(macron).toBe('khāneh');
    expect(ascii).toBe('khaneh');
  });

  it('aligns a multi-word sentence word by word, upgrading plain ascii و/ی spellings to their canonical macron', () => {
    const { macron } = canonicalizeExample('این کتاب خوب است', 'in ketāb khub ast');
    // "in" -> "īn", and خوب's و (an ascii-spelled long vowel here) -> "khūb".
    expect(macron).toBe('īn ketāb khūb ast');
  });

  it('keeps trailing sentence punctuation outside alignment', () => {
    const { macron } = canonicalizeExample('او کجا می‌رود؟', 'u kojā miravad؟');
    expect(macron.endsWith('؟')).toBe(true);
    expect(macron).toBe('ū kojā mīravad؟');
  });

  it('falls back to the authored draft for a word that fails to align', () => {
    const { macron } = canonicalizeExample('کتاب', 'xyz');
    expect(macron).toBe('xyz');
  });

  it('falls back gracefully (never throws) for a character outside the sound table', () => {
    const { macron } = canonicalizeExample('→', '→');
    expect(macron).toBe('→');
  });
});
