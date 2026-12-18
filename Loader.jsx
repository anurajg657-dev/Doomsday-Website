import { useEffect, useState } from 'react';

export default function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => { const t = setTimeout(() => setDone(true), 1700); return () => clearTimeout(t); }, []);
  return (
    <div id="load" className={done ? 'done' : ''}>
      <div>
        <h1>DOOMSDAY</h1>
        <div className="bar"><i /></div>
        <small>ACCESSING CLASSIFIED FILES</small>
      </div>
    </div>
  );
}
