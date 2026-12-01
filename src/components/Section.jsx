import { Example } from './Example';

export const Section = ({ section }) => (
  <section className="lesson-section">
    <h3>{section.heading}</h3>
    {section.paragraphs.map((p, i) => (
      <p key={i} className="lesson-paragraph" dangerouslySetInnerHTML={{ __html: toInlineFa(p) }} />
    ))}
    {section.examples?.length > 0 && (
      <div className="example-list">
        {section.examples.map((ex, i) => (
          <Example key={i} {...ex} />
        ))}
      </div>
    )}
  </section>
);

// Prose paragraphs embed short Persian spans inline (آیا, کتاب خوب...) as
// plain UTF-8 text; this just wraps the whole paragraph with dir=auto via a
// span so RTL runs inside an LTR paragraph still shape correctly, without
// needing a separate rich-text format for the lesson copy.
const toInlineFa = (text) => text.replace(/[؀-ۿ][؀-ۿ\s‌،؟]*[؀-ۿ]/g, (m) => `<span lang="fa" dir="rtl">${m}</span>`);
