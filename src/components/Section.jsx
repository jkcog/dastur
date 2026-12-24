import { Example } from './Example';
import { Mixed } from './Mixed';

export const Section = ({ section }) => (
  <section className="lesson-section">
    <h2 className="small">{section.heading}</h2>
    {section.paragraphs.map((p, i) => (
      <p key={i}><Mixed>{p}</Mixed></p>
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
