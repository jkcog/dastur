export const ProgressBadge = ({ progress }) => {
  if (progress.attempted === 0) return null;
  return <span className="score">{progress.mastered ? 'Mastered' : `${progress.correct} of ${progress.attempted} right`}</span>;
};
