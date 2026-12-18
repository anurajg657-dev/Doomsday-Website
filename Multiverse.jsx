import universes from '../data/universes.json';
import { IMG } from '../assets/images';

export default function Multiverse({ current, onSelect }) {
  const u = universes[current];
  return (
    <div className="wrap">
      <p className="k">MULTIVERSE CONTROL SYSTEM</p><h2>Choose a reality.</h2>
      <p className="sub">Select a universe. The core in the background retunes to its signature.</p>
      <div className="uni">
        <div className="list">
          {universes.map((x, i) => (
            <button key={x.id} className={`chip ${i === current ? 'on' : ''}`} onClick={() => onSelect(i)}>{x.name}</button>
          ))}
        </div>
        <div className="panel" style={{ minHeight: 260 }}>
          <p className="k">{u.name.toUpperCase()}</p>
          <h3 style={{ fontSize: 24, margin: '8px 0' }}>{u.status}</h3>
          <p className="sub" style={{ margin: 0 }}>{u.description}</p>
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
