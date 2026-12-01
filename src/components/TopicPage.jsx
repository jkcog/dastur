import { useState } from 'react';
import { Section } from './Section';
import { DrillRunner } from './DrillRunner';
import { ProgressBadge } from './ProgressBadge';
import { topicProgress } from '../lib/progress';

export const TopicPage = ({ topic, progress, onBack, onResult, onReset }) => {
  const [tab, setTab] = useState('learn');
  const tp = topicProgress(progress, topic.id);

  return (
    <div className="topic-page">
      <button type="button" className="btn-back" onClick={onBack}>
        ← All topics
      </button>

      <header className="topic-header">
        <h2>
          {topic.title} <span lang="fa" dir="rtl">{topic.titleFa}</span>
        </h2>
        <ProgressBadge progress={tp} />
      </header>

      <div className="tabs">
        <button type="button" className={`tab${tab === 'learn' ? ' active' : ''}`} onClick={() => setTab('learn')}>
          Learn
        </button>
        <button type="button" className={`tab${tab === 'drill' ? ' active' : ''}`} onClick={() => setTab('drill')}>
          Drill ({topic.drills.length})
        </button>
      </div>

      {tab === 'learn' ? (
        <div className="topic-learn">
          {topic.sections.map((section, i) => (
            <Section key={i} section={section} />
          ))}
          <button type="button" className="btn-check" onClick={() => setTab('drill')}>
            Start drills →
          </button>
        </div>
      ) : (
        <div className="topic-drill">
          <DrillRunner key={topic.id} drills={topic.drills} onResult={(correct) => onResult(topic.id, correct)} />
          {tp.attempted > 0 && (
            <button type="button" className="btn-reset" onClick={() => onReset(topic.id)}>
              Reset this topic's progress
            </button>
          )}
        </div>
      )}
    </div>
  );
};
