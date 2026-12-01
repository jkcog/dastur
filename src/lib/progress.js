// Progress is persisted to localStorage under exactly this key/shape so
// that the Persian Learning Center gateway site can read cross-app
// progress: { [topicId]: { attempted: number, correct: number, mastered: boolean } }
export const STORAGE_KEY = 'dastur_progress';

// A topic is "mastered" once a learner has gotten at least this many
// drills right, out of at least this many attempted, at this accuracy.
export const MASTERY_MIN_ATTEMPTS = 8;
export const MASTERY_MIN_ACCURACY = 0.8;

const emptyTopicProgress = () => ({ attempted: 0, correct: 0, mastered: false });

/** Reads the whole progress object from localStorage. Never throws. */
export const loadProgress = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

/** Writes the whole progress object to localStorage. Never throws. */
export const saveProgress = (progress) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Private browsing / storage full / storage disabled: progress just
    // doesn't persist across reloads, which is better than crashing.
  }
};

/**
 * Returns a new progress object with one topic's attempted/correct counts
 * incremented by a single drill result, and `mastered` recomputed. Pure -
 * does not touch localStorage itself.
 */
export const recordAttempt = (progress, topicId, wasCorrect) => {
  const prev = progress[topicId] ?? emptyTopicProgress();
  const attempted = prev.attempted + 1;
  const correct = prev.correct + (wasCorrect ? 1 : 0);
  const mastered =
    attempted >= MASTERY_MIN_ATTEMPTS && correct / attempted >= MASTERY_MIN_ACCURACY;
  return { ...progress, [topicId]: { attempted, correct, mastered } };
};

/** Progress for a single topic, defaulting to zeroes if none recorded yet. */
export const topicProgress = (progress, topicId) => progress[topicId] ?? emptyTopicProgress();

/** Resets one topic's progress back to zero (used by the "reset" control). */
export const resetTopic = (progress, topicId) => {
  const next = { ...progress };
  delete next[topicId];
  return next;
};
