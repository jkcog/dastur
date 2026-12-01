import { useMemo } from 'react';
import { canonicalizeExample } from '../lib/canonicalize';

/** One Persian-script example with its canonical romanization and English gloss. */
export const Example = ({ fa, fin, en }) => {
  const { macron, ascii } = useMemo(() => canonicalizeExample(fa, fin), [fa, fin]);

  return (
    <div className="example">
      <p className="example-fa" lang="fa" dir="rtl">
        {fa}
      </p>
      <p className="example-fin">
        {macron}
        {ascii !== macron && <span className="example-ascii"> ({ascii})</span>}
      </p>
      <p className="example-en">{en}</p>
    </div>
  );
};
