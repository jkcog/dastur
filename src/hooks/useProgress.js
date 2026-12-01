import { useCallback, useState } from 'react';
import { loadProgress, recordAttempt, resetTopic, saveProgress } from '../lib/progress';

/** Reads/writes dastur_progress in localStorage, mirroring it into state. */
export const useProgress = () => {
  const [progress, setProgress] = useState(() => loadProgress());

  const record = useCallback((topicId, wasCorrect) => {
    setProgress((prev) => {
      const next = recordAttempt(prev, topicId, wasCorrect);
      saveProgress(next);
      return next;
    });
  }, []);

  const reset = useCallback((topicId) => {
    setProgress((prev) => {
      const next = resetTopic(prev, topicId);
      saveProgress(next);
      return next;
    });
  }, []);

  return { progress, record, reset };
};
