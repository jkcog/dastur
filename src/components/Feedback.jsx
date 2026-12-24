import { Mixed } from './Mixed';

export const Feedback = ({ right, answer, children }) => (
  <p className="drill-feedback" role="status">
    <b className={right ? 'ok' : 'bad'}>{right ? 'Right.' : answer ? `Not quite. It’s ${answer}.` : 'Not quite.'}</b>{' '}
    <Mixed>{children}</Mixed>
  </p>
);
