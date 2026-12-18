import { useMemo, useState } from 'react';
import heroes from '../data/heroes.json';
import groups from '../data/groups.json';

export default function Heroes() {
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('All');

  const sections = useMemo(
    () =>
      groups
        .filter((g) => filter === 'All' || g.name === filter)
        .map((g) => ({
          ...g,
          list: heroes.filter(
            (h) => h.group === g.name && h.name.toLowerCase().includes(q.trim().toLowerCase())
          ),
        }))
        .filter((g) => g.list.length),
    [q, filter]
  );

  const visibleCount = useMemo(
    () => sections.reduce((sum, s) => sum + s.list.length, 0),
    [sections]
  );

  return (
    <div className="wrap">
      <p className="k">CHARACTER DATABASE // {visibleCount} OF {heroes.length} PROFILES</p>
      <h2>Defenders of the multiverse.</h2>
      <p className="sub">Comic-based profiles for fan reference. Appearances in the film are not confirmed here.</p>
      <div className="tools">
        <div className="search-wrap">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search a hero"
            aria-label="Search heroes"
          />
          {q && (
            <button
              type="button"
              className="search-clear"
              aria-label="Clear search"
              onClick={() => setQ('')}
            >
              ×
            </button>
          )}
        </div>
        {['All', ...groups.map((g) => g.name)].map((f) => (
          <button
            type="button"
            key={f}
            className={`chip ${filter === f ? 'on' : ''}`}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f === 'Guardians of the Galaxy' ? 'GUARDIANS' : f.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="grid">
        {sections.length === 0 && (
          <div className="empty-state">
            <p className="sub" style={{ marginBottom: 16 }}>No match. Try a different name or reset filters.</p>
            <button
              type="button"
              className="btn ghost"
              onClick={() => { setQ(''); setFilter('All'); }}
            >
              RESET FILTERS
            </button>
          </div>
        )}
        {sections.map((g) => (
          <div key={g.name} style={{ display: 'contents' }}>
            <div className="gh"><h3>{g.name}</h3><p>{g.tagline}</p></div>
            {g.list.map((h) => (
              <div className="card" key={h.id}>
                <span className="mono" aria-hidden="true">{h.name[0]}</span>
                <span className="k">{h.group.toUpperCase()}</span>
                <h3 style={{ marginTop: 8 }}>{h.name}</h3>
                <p>{h.bio}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
