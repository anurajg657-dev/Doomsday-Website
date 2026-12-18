import { useEffect, useRef, useState } from 'react';

// Tiny hash router: returns the active page id, falling back to "home".
export default function useHashRoute(pages, titles = {}) {
  const pagesRef = useRef(pages);
  pagesRef.current = pages;

  const read = () => {
    const h = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
    return pagesRef.current.includes(h) ? h : 'home';
  };

  const [route, setRoute] = useState(read);

  useEffect(() => {
    const onHash = () => {
      setRoute(read());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const section = titles[route];
    document.title = section
      ? `${section} — DOOMSDAY`
      : 'DOOMSDAY — The Multiverse Is Falling';
  }, [route, titles]);

  return route;
}
