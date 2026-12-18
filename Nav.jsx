import { useState } from 'react';
import site from '../data/site.json';

export default function Nav({ route }) {
  const [open, setOpen] = useState(false);
  return (
    <nav>
      <a className="logo" href="#home">DOOMSDAY<b>.</b></a>
      <button id="mt" aria-label="Toggle navigation" onClick={() => setOpen(o => !o)}>MENU</button>
      <div className={`links ${open ? 'on' : ''}`} id="links" onClick={() => setOpen(false)}>
        {site.nav.map(n => (
          <a key={n.hash} href={`#${n.hash}`} className={route === n.hash ? 'on' : ''}>{n.label}</a>
        ))}
      </div>
    </nav>
  );
}
