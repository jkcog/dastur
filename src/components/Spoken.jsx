import { Mixed } from './Mixed';
import { SPOKEN } from '../data/spoken';
import { playClip } from '../lib/clip';

const Cell = ({ label, fa, fin }) => (
  <button type="button" className="said" onClick={() => playClip(fin)}>
    <span className="quiet">{label}</span>
    <span className="fa" lang="fa" dir="rtl">{fa}</span>
    <span className="latin">{fin}</span>
    <span className="sr">listen</span>
  </button>
);

export const Spoken = ({ topicId }) => {
  const spoken = SPOKEN[topicId];
  return (
    <section className="lesson-section spoken">
      <h2 className="small">How people say it</h2>
      <p><Mixed>{spoken.note}</Mixed> Tap either one to hear it.</p>
      <ul>
        {spoken.rows.map(([en, written, reads, said, sounds]) => (
          <li key={en}>
            <strong>{en}</strong>
            <Cell label="written" fa={written} fin={reads} />
            <Cell label="spoken" fa={said} fin={sounds} />
          </li>
        ))}
      </ul>
      <p className="quiet">
        To speak like this, start with <a href="https://jkcog.github.io/harf-bezan/">Harf Bezan</a>.
      </p>
    </section>
  );
};
