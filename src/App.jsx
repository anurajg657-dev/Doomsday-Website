import { useMemo, useState } from 'react';
import useHashRoute from './hooks/useHashRoute';
import site from './data/site.json';
import universes from './data/universes.json';
import CoreCanvas from './components/CoreCanvas';
import Loader from './components/Loader';
import Nav from './components/Nav';
import Footer from './components/Footer';
import Lightbox from './components/Lightbox';
import Home from './pages/Home';
import Doom from './pages/Doom';
import Heroes from './pages/Heroes';
import Multiverse from './pages/Multiverse';
import Theories from './pages/Theories';
import Media from './pages/Media';
import About from './pages/About';

const PAGES = site.nav.map((n) => n.hash);
const PAGE_TITLES = Object.fromEntries(site.nav.map((n) => [n.hash, n.label]));

export default function App() {
  const route = useHashRoute(PAGES, PAGE_TITLES);
  const [uni, setUni] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const u = universes[uni] ?? universes[0];

  const page = useMemo(
    () =>
      ({
        home: <Home />,
        doom: <Doom />,
        heroes: <Heroes />,
        multiverse: <Multiverse current={uni} onSelect={setUni} />,
        theories: <Theories />,
        media: <Media onOpen={setLightbox} />,
        about: <About />,
      })[route],
    [route, uni]
  );

  return (
    <>
      <Loader />
      <CoreCanvas color={u.color} geo={u.geometry} dim={!['home', 'multiverse'].includes(route)} />
      <Nav route={route} />
      <main>
        <section className="page on" id={route} key={route}>
          {page}
        </section>
      </main>
      <Footer />
      <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}
