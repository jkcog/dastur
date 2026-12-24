import { useState } from 'react';
import { isDrillCorrect } from '../../lib/drillCheck';
import { Feedback } from '../Feedback';
import { Mixed } from '../Mixed';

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
      <p className="drill-prompt"><Mixed>{drill.prompt}</Mixed></p>
      <input
        type="text"
        className={`fill-input${checked ? (wasCorrect ? ' correct' : ' wrong') : ''}`}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        disabled={checked}
        dir="auto"
        aria-label="Your answer, in Latin or Persian letters"
        placeholder="Latin or Persian letters"
        autoComplete="off"
        autoCapitalize="off"
        spellCheck={false}
      />
      {!checked ? (
        <button type="submit" className="primary" disabled={!value.trim()}>
          Check
        </button>
      ) : (
        <Feedback right={wasCorrect} answer={drill.accepted[0]}>{drill.explanation}</Feedback>
      )}
    </form>
  );
};
