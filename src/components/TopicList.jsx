import { TOPICS } from '../data/topics';
import { topicProgress } from '../lib/progress';
import { ProgressBadge } from './ProgressBadge';

export const TopicList = ({ progress, onSelect }) => (
  <section className="topics">
    <h2>Ten topics</h2>
    <p className="quiet">Each one explains a rule, shows how people say it, then lets you try it.</p>
    <br />
    <div className="topic-list">
      {TOPICS.map((topic, i) => (
        <button key={topic.id} type="button" className="topic" onClick={() => onSelect(topic.id)}>
          <span className="num">{i + 1}</span>
          <span className="about">
            <strong>{topic.title}</strong>
            <span>{topic.summary}</span>
          </span>
          <ProgressBadge progress={topicProgress(progress, topic.id)} />
        </button>
      ))}
    </div>
  </section>
);
