import { useState } from 'react';
import './App.css';
import { getTopic } from './data/topics';
import { TopicList } from './components/TopicList';
import { TopicPage } from './components/TopicPage';
import { useProgress } from './hooks/useProgress';

export default function App() {
  const [selectedId, setSelectedId] = useState(null);
  const { progress, record, reset } = useProgress();

  const topic = selectedId ? getTopic(selectedId) : null;

  return (
    <div className="app">
      <header className="app-header">
        <h1>
          Dastur <span className="fa" lang="fa" dir="rtl">دستور</span>
        </h1>
        <p className="app-subtitle">Formal Persian grammar: explained, then drilled.</p>
      </header>

      <main>
        {topic ? (
          <TopicPage
            topic={topic}
            progress={progress}
            onBack={() => setSelectedId(null)}
            onResult={record}
            onReset={reset}
          />
        ) : (
          <TopicList progress={progress} onSelect={setSelectedId} />
        )}
      </main>

      <footer className="footer">
        <div className="footer-content">
          <span>Built with </span>
          <a href="https://github.com/jkcog/persian-core" target="_blank" rel="noopener noreferrer" className="footer-link">
            persian-core
          </a>
          <span className="separator">•</span>
          <span>the complement to </span>
          <a href="https://github.com/jkcog/harf-bezan" target="_blank" rel="noopener noreferrer" className="footer-link">
            harf-bezan
          </a>
          <span className="separator">•</span>
          <a href="https://github.com/jkcog/dastur" target="_blank" rel="noopener noreferrer" className="footer-link">
            View Source
          </a>
        </div>
      </footer>
    </div>
  );
}
