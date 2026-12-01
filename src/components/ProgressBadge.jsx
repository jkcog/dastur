export const ProgressBadge = ({ progress }) => {
  if (progress.mastered) return <span className="badge badge-mastered">Mastered</span>;
  if (progress.attempted === 0) return <span className="badge badge-new">Not started</span>;
  return (
    <span className="badge badge-progress">
      {progress.correct}/{progress.attempted}
    </span>
  );
};
