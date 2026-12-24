import { useState } from 'react';
import { checkDrill } from '../../lib/drillCheck';
import { Mixed } from '../Mixed';

export const TableDrill = ({ drill, onAnswered }) => {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState({});

  const update = (person, value) => {
    if (checked) return;
    setAnswers((prev) => ({ ...prev, [person]: value }));
  };

  const check = (e) => {
    e.preventDefault();
    if (checked) return;
    const { allCorrect, results: rowResults } = checkDrill(drill, answers);
    setResults(rowResults);
    setChecked(true);
    onAnswered(allCorrect);
  };

  const allFilled = drill.rows.every((row) => (answers[row.person] ?? '').trim());

  return (
    <form className="drill" onSubmit={check}>
      <p className="drill-prompt"><Mixed>{drill.prompt}</Mixed></p>
      <table className="table-drill">
        <tbody>
          {drill.rows.map((row) => {
            const rowChecked = checked && row.person in results;
            const rowOk = rowChecked && results[row.person];
            return (
              <tr key={row.person}>
                <td className="table-drill-label">{row.label}</td>
                <td>
                  <input
                    type="text"
                    className={`fill-input${rowChecked ? (rowOk ? ' correct' : ' wrong') : ''}`}
                    value={answers[row.person] ?? ''}
                    onChange={(e) => update(row.person, e.target.value)}
                    disabled={checked}
                    dir="auto"
                    aria-label={row.label}
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                  />
                </td>
                {rowChecked && !rowOk && <td className="table-drill-answer">{row.answer}</td>}
              </tr>
            );
          })}
        </tbody>
      </table>
      {!checked ? (
        <button type="submit" className="primary" disabled={!allFilled}>
          Check all
        </button>
      ) : (
        <p className="drill-feedback" role="status">
          <b className={Object.values(results).every(Boolean) ? 'ok' : 'bad'}>
            {Object.values(results).filter(Boolean).length} of {drill.rows.length} right.
          </b>{' '}
          <Mixed>{drill.explanation}</Mixed>
        </p>
      )}
    </form>
  );
};
