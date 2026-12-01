import { TOPICS } from '../data/topics';
import { topicProgress } from '../lib/progress';
import { ProgressBadge } from './ProgressBadge';

export const TopicList = ({ progress, onSelect }) => (
  <div className="topic-list">
    {TOPICS.map((topic, i) => (
      <button key={topic.id} type="button" className="topic-card" onClick={() => onSelect(topic.id)}>
        <span className="topic-card-number">{i + 1}</span>
        <span className="topic-card-body">
          <span className="topic-card-title">
            {topic.title} <span lang="fa" dir="rtl" className="topic-card-titlefa">{topic.titleFa}</span>
          </span>
          <span className="topic-card-summary">{topic.summary}</span>
        </span>
        <ProgressBadge progress={topicProgress(progress, topic.id)} />
      </button>
    ))}
  </div>
);
