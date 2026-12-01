import { useState } from 'react';
import { isDrillCorrect } from '../../lib/drillCheck';

export const FillDrill = ({ drill, onAnswered }) => {
  const [value, setValue] = useState('');
  const [checked, setChecked] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);

  const check = (e) => {
    e.preventDefault();
    if (checked) return;
    const correct = isDrillCorrect(drill, value);
    setWasCorrect(correct);
    setChecked(true);
    onAnswered(correct);
  };

  return (
    <form className="drill" onSubmit={check}>
      <p className="drill-prompt">{drill.prompt}</p>
      <input
        type="text"
        className={`fill-input${checked ? (wasCorrect ? ' correct' : ' wrong') : ''}`}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={checked}
        placeholder="Type the romanization…"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
      />
      {!checked ? (
        <button type="submit" className="btn-check" disabled={!value.trim()}>
          Check
        </button>
      ) : (
        <p className={`drill-feedback ${wasCorrect ? 'ok' : 'bad'}`}>
          {wasCorrect ? 'Correct. ' : `Not quite - accepted: ${drill.accepted[0]}. `}
          {drill.explanation}
        </p>
      )}
    </form>
  );
};
