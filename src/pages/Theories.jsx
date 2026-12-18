import { useState } from 'react';
import seed from '../data/theories.json';

const KEY = 'dd-th';
const load = () => {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(s) ? s : [];
  } catch {
    return [];
  }
};

export default function Theories() {
  const [mine, setMine] = useState(load);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      setMsg('Write your theory before submitting.');
      return;
    }
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      label: `FAN THEORY // ${(name.trim() || 'Anonymous').toUpperCase()}`,
      text: text.trim(),
    };
    const next = [entry, ...mine];
    setMine(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    setText('');
    setMsg('Theory submitted. Saved locally in this browser.');
  };

  const remove = (id) => {
    const next = mine.filter((item) => item.id !== id);
    setMine(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  };

  return (
    <div className="wrap">
      <p className="k">FAN THEORIES</p><h2>What do you think happens?</h2>
      <p className="sub">Speculation only. Nothing here is confirmed by Marvel Studios.</p>
      <form className="panel" style={{ marginBottom: 34, maxWidth: 640 }} onSubmit={submit}>
        <h3>Submit a theory</h3>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your codename"
          aria-label="Your codename"
          style={{ margin: '12px 0' }}
          maxLength={30}
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          placeholder="Your theory"
          aria-label="Your theory"
          maxLength={300}
        />
        <div className="th-form-foot">
          <button type="submit" className="btn">SUBMIT THEORY</button>
          <span className="th-count">{text.length}/300</span>
        </div>
        {msg && <p role="status" style={{ fontSize: 13, color: 'var(--silver)', marginTop: 10 }}>{msg}</p>}
      </form>
      {mine.map((t, i) => (
        <div className="th th-row" key={t.id || `mine-${i}`}>
          <div>
            <b>{t.label}</b>
            <p>{t.text}</p>
          </div>
          <button
            type="button"
            className="chip th-del"
            aria-label="Delete theory"
            onClick={() => remove(t.id)}
          >
            REMOVE
          </button>
        </div>
      ))}
      {seed.map((t, i) => (
        <div className="th" key={`seed-${i}`}>
          <b>{t.label}</b>
          <p>{t.text}</p>
        </div>
      ))}
    </div>
  );
}
