import { useEffect } from 'react';

export default function Lightbox({ src, onClose }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [onClose]);
  return (
    <div id="lb" role="dialog" aria-label="Image viewer" className={src ? 'on' : ''} onClick={onClose}>
      {src && <img src={src} alt="" />}
    </div>
  );
}
