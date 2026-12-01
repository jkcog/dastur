import { useState } from 'react';
import { isDrillCorrect } from '../../lib/drillCheck';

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
      <p className="drill-prompt">{drill.prompt}</p>
      <div className="mcq-choices">
        {drill.choices.map((choice, i) => {
          const isCorrect = checked && i === drill.correctIndex;
          const isWrongPick = checked && i === selected && i !== drill.correctIndex;
          return (
            <button
              key={i}
              type="button"
              className={`mcq-choice${selected === i ? ' selected' : ''}${isCorrect ? ' correct' : ''}${isWrongPick ? ' wrong' : ''}`}
              onClick={() => choose(i)}
              disabled={checked}
            >
              <span lang="fa" dir="rtl">
                {choice}
              </span>
            </button>
          );
        })}
      </div>
      {!checked ? (
        <button type="button" className="btn-check" onClick={check} disabled={selected === null}>
          Check
        </button>
      ) : (
        <p className={`drill-feedback ${isDrillCorrect(drill, selected) ? 'ok' : 'bad'}`}>
          {isDrillCorrect(drill, selected) ? 'Correct. ' : 'Not quite. '}
          {drill.explanation}
        </p>
      )}
    </div>
  );
};
