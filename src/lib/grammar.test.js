import { describe, expect, it } from 'vitest';
import { comparativeForm, ezafeLink, ezafeSuffix, pluralize, possessiveForm } from './grammar';

describe('pluralize', () => {
  it('appends ZWNJ + hā regardless of the final letter', () => {
    expect(pluralize({ fa: 'کتاب', fin: 'ketāb' })).toEqual({ fa: 'کتاب‌ها', fin: 'ketāb-hā' });
    expect(pluralize({ fa: 'خانه', fin: 'khāneh' })).toEqual({ fa: 'خانه‌ها', fin: 'khāneh-hā' });
  });
});

describe('ezafeSuffix', () => {
  it('is an unwritten -e after a consonant', () => {
    expect(ezafeSuffix({ fa: 'کتاب', fin: 'ketāb' })).toEqual({ fa: '', fin: '-e' });
  });

  it('is a combining hamze over a final ه', () => {
    expect(ezafeSuffix({ fa: 'خانه', fin: 'khāneh' })).toEqual({ fa: 'ٔ', fin: '-ye' });
  });

  it('is said but not written after ی', () => {
    expect(ezafeSuffix({ fa: 'صندلی', fin: 'sandalī' })).toEqual({ fa: '', fin: '-ye' });
  });

  it('is a written ی after ا/و', () => {
    expect(ezafeSuffix({ fa: 'پا', fin: 'pā' })).toEqual({ fa: 'ی', fin: '-ye' });
  });
});

describe('ezafeLink', () => {
  it('links a consonant-final noun to an adjective', () => {
    expect(ezafeLink({ fa: 'کتاب', fin: 'ketāb' }, { fa: 'خوب', fin: 'khūb' })).toEqual({
      fa: 'کتاب خوب',
      fin: 'ketāb-e khūb',
    });
  });

  it('links a he-final noun with the hamze form', () => {
    expect(ezafeLink({ fa: 'خانه', fin: 'khāneh' }, { fa: 'بزرگ', fin: 'bozorg' })).toEqual({
      fa: 'خانهٔ بزرگ',
      fin: 'khāneh-ye bozorg',
    });
  });
});

describe('possessiveForm', () => {
  it('attaches directly after a consonant', () => {
    expect(possessiveForm({ fa: 'کتاب', fin: 'ketāb' }, '1sg')).toEqual({ fa: 'کتابم', fin: 'ketābam' });
    expect(possessiveForm({ fa: 'کتاب', fin: 'ketāb' }, '3pl')).toEqual({ fa: 'کتابشان', fin: 'ketābeshān' });
  });

  it('attaches after a ZWNJ when the noun ends in ه', () => {
    expect(possessiveForm({ fa: 'خانه', fin: 'khāneh' }, '1sg')).toEqual({ fa: 'خانه‌ام', fin: 'khāneh-am' });
  });

  it('drops the e of our, your and their after a silent ه', () => {
    expect(possessiveForm({ fa: 'خانه', fin: 'khāneh' }, '1pl')).toEqual({ fa: 'خانه‌مان', fin: 'khāneh-mān' });
    expect(possessiveForm({ fa: 'خانه', fin: 'khāneh' }, '3pl')).toEqual({ fa: 'خانه‌شان', fin: 'khāneh-shān' });
  });

  it('inserts a glide when the noun ends in ا/و', () => {
    expect(possessiveForm({ fa: 'پا', fin: 'pā' }, '1sg')).toEqual({ fa: 'پایم', fin: 'pāyam' });
  });
});

describe('comparativeForm', () => {
  it('adds the regular -tar/-tarin suffix', () => {
    expect(comparativeForm({ fa: 'بزرگ', fin: 'bozorg' }, 'tar')).toEqual({ fa: 'بزرگ‌تر', fin: 'bozorg-tar' });
    expect(comparativeForm({ fa: 'بزرگ', fin: 'bozorg' }, 'tarin')).toEqual({ fa: 'بزرگ‌ترین', fin: 'bozorg-tarīn' });
  });

  it('uses the suppletive form for irregular adjectives', () => {
    expect(comparativeForm({ fa: 'خوب', fin: 'khūb' }, 'tar')).toEqual({ fa: 'بهتر', fin: 'behtar' });
    expect(comparativeForm({ fa: 'خوب', fin: 'khūb' }, 'tarin')).toEqual({ fa: 'بهترین', fin: 'behtarīn' });
  });
});
