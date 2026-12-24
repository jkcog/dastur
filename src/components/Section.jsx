import { Example } from './Example';
import { Mixed } from './Mixed';

export const Section = ({ section }) => (
  <section className="lesson-section">
    <h3>{section.heading}</h3>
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
