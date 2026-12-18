import { useMemo, useState } from 'react';
import heroes from '../data/heroes.json';
import groups from '../data/groups.json';

export default function Heroes() {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('All');

  const sections = useMemo(() => groups
    .filter(g => filter === 'All' || g.name === filter)
    .map(g => ({ ...g, list: heroes.filter(h => h.group === g.name && h.name.toLowerCase().includes(q.toLowerCase())) }))
    .filter(g => g.list.length), [q, filter]);

  return (
    <div className="wrap">
      <p className="k">CHARACTER DATABASE</p><h2>Defenders of the multiverse.</h2>
      <p className="sub">Comic-based profiles for fan reference. Appearances in the film are not confirmed here.</p>
      <div className="tools">
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search a hero" aria-label="Search heroes" />
        {['All', ...groups.map(g => g.name)].map(f => (
          <button key={f} className={`chip ${filter === f ? 'on' : ''}`} onClick={() => setFilter(f)}>
            {f === 'Guardians of the Galaxy' ? 'GUARDIANS' : f.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="grid">
        {sections.length === 0 && <p className="sub">No match. Try a different name.</p>}
        {sections.map(g => (
          <div key={g.name} style={{ display: 'contents' }}>
            <div className="gh"><h3>{g.name}</h3><p>{g.tagline}</p></div>
            {g.list.map(h => (
              <div className="card" key={h.id}>
                <span className="mono">{h.name[0]}</span>
                <span className="k">{h.group.toUpperCase()}</span>
                <h3 style={{ marginTop: 8 }}>{h.name}</h3><p>{h.bio}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
