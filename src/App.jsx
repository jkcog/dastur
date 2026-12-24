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

  const open = (id) => {
    setSelectedId(id);
    window.scrollTo(0, 0);
  };

  return (
    <div className={topic ? 'app' : 'app home'}>
      {topic ? (
        <>
          <nav className="top" aria-label="Where you are">
            <button type="button" onClick={() => open(null)}>dastur</button> / {topic.title.toLowerCase()}
          </nav>
          <main>
            <TopicPage key={topic.id} topic={topic} progress={progress} onResult={record} onReset={reset} />
          </main>
        </>
      ) : (
        <main>
          <div className="home-top">
            <div>
              <h1>Dastur</h1>
              <p className="lead">
                Persian is written one way and said another. This is the written one: books, news, signs and letters.
              </p>
            </div>
            <div className="registers">
              <p className="register">
                <span><strong>mīravam</strong> written</span>
                <span className="fa" lang="fa" dir="rtl"><span className="is-prefix">می‌</span>رو<span className="is-ending">م</span></span>
              </p>
              <p className="register">
                <span><strong>mīram</strong> spoken</span>
                <span className="fa" lang="fa" dir="rtl"><span className="is-prefix">می‌</span>ر<span className="is-ending">م</span></span>
              </p>
            </div>
          </div>
          <TopicList progress={progress} onSelect={open} />
        </main>
      )}
      <footer>
        <a href="https://jkcog.github.io/persian-resources/">More free Persian tools</a>
        <a href="https://github.com/jkcog/dastur">Source code</a>
      </footer>
    </div>
  );
}
