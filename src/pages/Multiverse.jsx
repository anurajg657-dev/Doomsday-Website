import universes from '../data/universes.json';
import { IMG } from '../assets/images';

export default function Multiverse({ current, onSelect }) {
  const u = universes[current] ?? universes[0];

  return (
    <div className="wrap">
      <p className="k">MULTIVERSE CONTROL SYSTEM</p><h2>Choose a reality.</h2>
      <p className="sub">Select a universe. The core in the background retunes to its signature.</p>
      <div className="uni">
        <div className="list">
          {universes.map((x, i) => (
            <button
              type="button"
              key={x.id}
              className={`chip ${i === current ? 'on' : ''}`}
              aria-pressed={i === current}
              style={i === current ? { borderColor: x.color, color: x.color } : undefined}
              onClick={() => onSelect(i)}
            >
              <span>{x.name}</span>
            </button>
          ))}
        </div>
        <div className="panel" style={{ minHeight: 260, borderLeftColor: u.color }}>
          <div className="uni-meta">
            <p className="k" style={{ color: u.color }}>{u.name.toUpperCase()}</p>
            <span className="uni-badge" style={{ color: u.color, borderColor: u.color }}>
              {u.status}
            </span>
          </div>
          <h3 style={{ fontSize: 24, margin: '12px 0 8px' }}>{u.id.toUpperCase()}</h3>
          <p className="sub" style={{ margin: '0 0 18px' }}>{u.description}</p>
          <p className="k" style={{ color: 'var(--silver)' }}>
            CORE GEOMETRY // {u.geometryName.toUpperCase()}
          </p>
        </div>
      </div>
      <div className="split" style={{ marginTop: 46 }}>
        <div className="img"><img src={IMG['hud.jpg']} alt="Futuristic green command room with holographic monitors" /></div>
        <div>
          <h3 className="k">COMMAND CENTRE</h3>
          <p className="sub" style={{ marginTop: 12 }}>Every incursion is watched from here. When a universe fails its stability scan, the alarm turns red.</p>
        </div>
      </div>
    </div>
  );
}
