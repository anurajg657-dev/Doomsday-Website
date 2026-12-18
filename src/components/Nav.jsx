import { useEffect, useRef, useState } from 'react';
import site from '../data/site.json';

export default function Nav({ route }) {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onClickOutside);
    };
  }, [open]);

  return (
    <nav ref={navRef} aria-label="Primary">
      <a className="logo" href="#home" onClick={() => setOpen(false)}>
        DOOMSDAY<b>.</b>
      </a>
      <button
        id="mt"
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        aria-controls="links"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? 'CLOSE' : 'MENU'}
      </button>
      <div className={`links ${open ? 'on' : ''}`} id="links">
        {site.nav.map((n) => (
          <a
            key={n.hash}
            href={`#${n.hash}`}
            className={route === n.hash ? 'on' : ''}
            aria-current={route === n.hash ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {n.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
