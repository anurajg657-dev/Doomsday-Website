import { useEffect } from 'react';

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  return (
    <div
      id="lb"
      role="dialog"
      aria-modal="true"
      aria-label={item?.caption || 'Image viewer'}
      aria-hidden={!item}
      className={item ? 'on' : ''}
      onClick={onClose}
    >
      {item && (
        <div className="lb-inner" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="lb-close"
            aria-label="Close image viewer"
            onClick={onClose}
          >
            CLOSE [ESC]
          </button>
          <img src={item.src} alt={item.caption || 'Media preview'} />
          {item.caption && <p className="lb-caption">{item.caption}</p>}
        </div>
      )}
    </div>
  );
}
