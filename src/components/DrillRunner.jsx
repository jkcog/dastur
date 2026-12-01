import { useState } from 'react';
import { McqDrill } from './drills/McqDrill';
import { FillDrill } from './drills/FillDrill';
import { TableDrill } from './drills/TableDrill';

const DRILL_COMPONENTS = { mcq: McqDrill, fill: FillDrill, table: TableDrill };

/** Runs a topic's drills one at a time, recording each result via onResult. */
export const DrillRunner = ({ drills, onResult }) => {
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [sessionScore, setSessionScore] = useState({ attempted: 0, correct: 0 });
  const [answered, setAnswered] = useState(false);

  if (done) {
    return (
      <div className="drill-session-done">
        <p>
          Session complete: {sessionScore.correct} / {sessionScore.attempted} correct.
        </p>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            setIndex(0);
            setDone(false);
            setSessionScore({ attempted: 0, correct: 0 });
          }}
        >
          Drill again
        </button>
      </div>
    );
  }

  const drill = drills[index];
  const Component = DRILL_COMPONENTS[drill.type];

  const handleAnswered = (wasCorrect) => {
    onResult(wasCorrect);
    setAnswered(true);
    setSessionScore((prev) => ({ attempted: prev.attempted + 1, correct: prev.correct + (wasCorrect ? 1 : 0) }));
  };

  const advance = () => {
    setAnswered(false);
    if (index + 1 >= drills.length) setDone(true);
    else setIndex(index + 1);
  };

  return (
    <div className="drill-runner">
      <p className="drill-progress">
        Drill {index + 1} / {drills.length}
      </p>
      {/* key forces a fresh drill component (and its own internal
          checked/selected state) each time the question changes */}
      <Component key={drill.id} drill={drill} onAnswered={handleAnswered} />
      {answered && (
        <button type="button" className="btn-next" onClick={advance}>
          {index + 1 >= drills.length ? 'Finish' : 'Next'} →
        </button>
      )}
    </div>
  );
};
