import { useMemo } from 'react';
import { canonicalizeExample } from '../lib/canonicalize';
import { playClip } from '../lib/clip';

/** One Persian-script example with its canonical romanization and English gloss. */
export const Example = ({ fa, fin, en }) => {
  const { macron } = useMemo(() => canonicalizeExample(fa, fin), [fa, fin]);

  return (
    <div className="example">
      <p className="example-fa" lang="fa" dir="rtl">
        {fa}
      </p>
      <p className="example-fin">
        {macron.replaceAll('؟', '?')}
        {!macron.includes('→') && (
          <button type="button" className="text" aria-label={`Listen to ${macron}`} onClick={() => playClip(macron)}>Listen</button>
        )}
      </p>
      <p className="example-en">{en}</p>
    </div>
  );
};
