import { useState } from 'react';
import { Section } from './Section';
import { Spoken } from './Spoken';
import { DrillRunner } from './DrillRunner';
import { ProgressBadge } from './ProgressBadge';
import { topicProgress } from '../lib/progress';

export const TopicPage = ({ topic, progress, onResult, onReset }) => {
  const [tab, setTab] = useState('learn');
  const tp = topicProgress(progress, topic.id);

  const show = (name) => {
    setTab(name);
    window.scrollTo(0, 0);
  };

  return (
    <div className="topic-page">
      <header className="title">
        <h1>{topic.title}</h1>
        <span className="fa" lang="fa" dir="rtl">{topic.titleFa}</span>
      </header>

      <div className="tabs">
        <button type="button" aria-pressed={tab === 'learn'} className={`tab${tab === 'learn' ? ' active' : ''}`} onClick={() => show('learn')}>
          Learn
        </button>
        <button type="button" aria-pressed={tab === 'drill'} className={`tab${tab === 'drill' ? ' active' : ''}`} onClick={() => show('drill')}>
          Try it ({topic.drills.length})
        </button>
      </div>
      {tab === 'learn' ? (
        <div className="topic-learn">
          <ProgressBadge progress={tp} />
          {topic.sections.map((section) => (
            <Section key={section.heading} section={section} />
          ))}
          <Spoken topicId={topic.id} />
          <button type="button" className="primary" onClick={() => show('drill')}>
            Try it
          </button>
        </div>
      ) : (
        <div className="topic-drill">
          <DrillRunner key={topic.id} drills={topic.drills} onResult={(correct) => onResult(topic.id, correct)} />
          {tp.attempted > 0 && (
            <button type="button" className="text btn-reset" onClick={() => onReset(topic.id)}>
              Start this topic’s score again
            </button>
          )}
        </div>
      )}
    </div>
  );
};
