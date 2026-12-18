import { useEffect, useState } from 'react';
import doom from '../data/doom.json';
import { IMG } from '../assets/images';

export default function Doom() {
  const [filled, setFilled] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setFilled(true), 150);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="wrap">
      <p className="k">CLASSIFIED FILE // {doom.file}</p>
      <h2 className="ph" style={{ fontSize: 'clamp(30px,6vw,64px)', color: 'var(--glow)' }}>{doom.name}</h2>
      <p className="sub">The Latverian monarch. Scientist, sorcerer, and the one threat that every universe has a file on.</p>
      <div className="split">
        <div className="img scan"><img src={IMG['doom2.jpg']} alt="Doctor Doom in armour and a green hood, eyes glowing" /></div>
        <div className="panel">
          <h3>Threat intelligence</h3>
          {doom.stats.map((s) => (
            <div className="stat" key={s.label}>
              <div><span>{s.label}</span><span>{s.value}</span></div>
              <s role="progressbar" aria-label={s.label} aria-valuenow={s.value} aria-valuemin={0} aria-valuemax={100}>
                <i style={{ width: filled ? `${s.value}%` : 0 }} />
              </s>
            </div>
          ))}
        </div>
      </div>
      <div className="grid" style={{ marginTop: 40 }}>
        {doom.cards.map((c) => (
          <div className="card" key={c.title}>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
