import { useState } from 'react';
import { isDrillCorrect } from '../../lib/drillCheck';
import { Feedback } from '../Feedback';
import { Mixed } from '../Mixed';

export const McqDrill = ({ drill, onAnswered }) => {
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);

  const choose = (index) => {
    if (checked) return;
    setSelected(index);
  };

  const check = () => {
    if (selected === null) return;
    setChecked(true);
    onAnswered(isDrillCorrect(drill, selected));
  };

  return (
    <div className="drill">
      <p className="drill-prompt"><Mixed>{drill.prompt}</Mixed></p>
      <div className="mcq-choices">
        {drill.choices.map((choice, i) => {
          const isCorrect = checked && i === drill.correctIndex;
          const isWrongPick = checked && i === selected && i !== drill.correctIndex;
          return (
            <button
              key={i}
              type="button"
              className={`mcq-choice${/[آ-ی]/.test(choice) ? ' has-fa' : ''}${selected === i ? ' selected' : ''}${isCorrect ? ' correct' : ''}${isWrongPick ? ' wrong' : ''}`}
              onClick={() => choose(i)}
              disabled={checked}
            >
              <Mixed>{choice}</Mixed>
            </button>
          );
        })}
      </div>
      {!checked ? (
        <button type="button" className="primary" onClick={check} disabled={selected === null}>
          Check
        </button>
      ) : (
        <Feedback right={isDrillCorrect(drill, selected)}>{drill.explanation}</Feedback>
      )}
    </div>
  );
};
