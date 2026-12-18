import { useEffect, useState } from 'react';

// Tiny hash router: returns the active page id, falling back to "home".
export default function useHashRoute(pages) {
  const read = () => {
    const h = window.location.hash.slice(1);
    return pages.includes(h) ? h : 'home';
  };
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onHash = () => { setRoute(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return route;
}
