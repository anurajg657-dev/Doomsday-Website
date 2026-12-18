import { useEffect, useState } from 'react';

export default function Loader() {
  const [done, setDone] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  const [removed, setRemoved] = useState(done);

  useEffect(() => {
    if (done) {
      const unmountTimer = setTimeout(() => setRemoved(true), 800);
      return () => clearTimeout(unmountTimer);
    }
    const doneTimer = setTimeout(() => setDone(true), 1700);
    return () => clearTimeout(doneTimer);
  }, [done]);

  if (removed) return null;

  return (
    <div
      id="load"
      className={done ? 'done' : ''}
      aria-hidden={done}
      onClick={() => setDone(true)}
    >
      <div>
        <h1>DOOMSDAY</h1>
        <div className="bar"><i /></div>
        <small>ACCESSING CLASSIFIED FILES</small>
      </div>
    </div>
  );
}
