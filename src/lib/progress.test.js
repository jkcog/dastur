import { beforeEach, describe, expect, it } from 'vitest';
import {
  MASTERY_MIN_ACCURACY,
  MASTERY_MIN_ATTEMPTS,
  STORAGE_KEY,
  loadProgress,
  recordAttempt,
  resetTopic,
  saveProgress,
  topicProgress,
} from './progress';

beforeEach(() => {
  localStorage.clear();
});

describe('loadProgress / saveProgress', () => {
  it('round-trips through localStorage under the dastur_progress key', () => {
    saveProgress({ nouns: { attempted: 2, correct: 1, mastered: false } });
    expect(localStorage.getItem(STORAGE_KEY)).not.toBeNull();
    expect(loadProgress()).toEqual({ nouns: { attempted: 2, correct: 1, mastered: false } });
  });

  it('loadProgress returns {} when nothing is stored, and never throws', () => {
    expect(loadProgress()).toEqual({});
  });

  it('loadProgress returns {} for corrupted JSON instead of throwing', () => {
    localStorage.setItem(STORAGE_KEY, '{not valid json');
    expect(loadProgress()).toEqual({});
  });

  it('loadProgress returns {} when the stored value is not an object (e.g. a stray number)', () => {
    localStorage.setItem(STORAGE_KEY, '42');
    expect(loadProgress()).toEqual({});
  });
});

describe('recordAttempt', () => {
  it('starts a fresh topic at 1/1 (or 0/1) and is not mastered yet', () => {
    const next = recordAttempt({}, 'ezafe', true);
    expect(next.ezafe).toEqual({ attempted: 1, correct: 1, mastered: false });

    const wrongFirst = recordAttempt({}, 'ezafe', false);
    expect(wrongFirst.ezafe).toEqual({ attempted: 1, correct: 0, mastered: false });
  });

  it('accumulates across calls without mutating the input object', () => {
    const first = recordAttempt({}, 'present', true);
    const second = recordAttempt(first, 'present', false);
    expect(second.present).toEqual({ attempted: 2, correct: 1, mastered: false });
    expect(first.present).toEqual({ attempted: 1, correct: 1, mastered: false }); // untouched
  });

  it('does not affect other topics', () => {
    const withNouns = recordAttempt({}, 'nouns', true);
    const withBoth = recordAttempt(withNouns, 'ezafe', true);
    expect(withBoth.nouns).toEqual({ attempted: 1, correct: 1, mastered: false });
  });

  it(`marks mastered once attempted >= ${MASTERY_MIN_ATTEMPTS} and accuracy >= ${MASTERY_MIN_ACCURACY}`, () => {
    let progress = {};
    for (let i = 0; i < MASTERY_MIN_ATTEMPTS - 1; i++) {
      progress = recordAttempt(progress, 'past', true);
    }
    expect(progress.past.mastered).toBe(false); // one short of the minimum attempts

    progress = recordAttempt(progress, 'past', true);
    expect(progress.past).toEqual({
      attempted: MASTERY_MIN_ATTEMPTS,
      correct: MASTERY_MIN_ATTEMPTS,
      mastered: true,
    });
  });

  it('does not mark mastered when attempts are high but accuracy is low', () => {
    let progress = {};
    for (let i = 0; i < 20; i++) {
      progress = recordAttempt(progress, 'future', i % 2 === 0);
    }
    expect(progress.future.attempted).toBe(20);
    expect(progress.future.mastered).toBe(false);
  });
});

describe('topicProgress', () => {
  it('defaults to zeroes for a topic with no recorded attempts', () => {
    expect(topicProgress({}, 'negation')).toEqual({ attempted: 0, correct: 0, mastered: false });
  });
});

describe('resetTopic', () => {
  it('removes just the named topic', () => {
    const progress = { nouns: { attempted: 5, correct: 5, mastered: true }, ezafe: { attempted: 1, correct: 0, mastered: false } };
    const next = resetTopic(progress, 'nouns');
    expect(next.nouns).toBeUndefined();
    expect(next.ezafe).toEqual(progress.ezafe);
  });
});
