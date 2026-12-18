import { useState } from 'react';
import seed from '../data/theories.json';

const KEY = 'dd-th';
const load = () => { try { const s = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(s) ? s : []; } catch { return []; } };

export default function Theories() {
  const [mine, setMine] = useState(load);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');

  const submit = () => {
    if (!text.trim()) return setMsg('Write your theory before submitting.');
    const entry = { label: `FAN THEORY // ${(name.trim() || 'Anonymous').toUpperCase()}`, text: text.trim() };
    const next = [...mine, entry];
    setMine(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
    setText(''); setMsg('Theory submitted. It is saved on this device only.');
  };

  return (
    <div className="wrap">
      <p className="k">FAN THEORIES</p><h2>What do you think happens?</h2>
      <p className="sub">Speculation only. Nothing here is confirmed by Marvel Studios.</p>
      <div className="panel" style={{ marginBottom: 34, maxWidth: 640 }}>
        <h3>Submit a theory</h3>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Your codename" style={{ margin: '12px 0' }} maxLength={30} />
        <textarea value={text} onChange={e => setText(e.target.value)} rows={3} placeholder="Your theory" maxLength={300} />
        <button className="btn" style={{ marginTop: 14 }} onClick={submit}>SUBMIT THEORY</button>
        <p style={{ fontSize: 13, color: 'var(--silver)', marginTop: 10 }}>{msg}</p>
      </div>
      {[...seed, ...mine].map((t, i) => <div className="th" key={i}><b>{t.label}</b><p>{t.text}</p></div>)}
    </div>
  );
}
