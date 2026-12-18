import site from '../data/site.json';
import { IMG } from '../assets/images';

export default function Home() {
  const { hero, intel } = site;
  return (
    <>
      <div className="hero">
        <p className="tag">{hero.tag}</p>
        <h1>
          <span className="glitch" data-t={hero.line1}>{hero.line1}</span>
          <em>{hero.line2}</em>
        </h1>
        <p className="quote">{hero.quote}</p>
        <a className="btn" href="#doom">{hero.cta}</a>
        <div className="foot-hud"><span>{hero.hudLeft}</span><span>{hero.hudRight}</span></div>
      </div>

      <div className="wrap" style={{ paddingBottom: 0 }}>
        <div className="split">
          <div>
            <p className="k">THE POSTER</p><h2>Marked: {site.releaseDate}.</h2>
            <p className="sub">Doom stands in a hall of green glass with the multiverse behind him. This is the image the whole site is built around.</p>
            <a className="btn ghost" href="#heroes">MEET THE HEROES</a>
          </div>
          <div className="img poster"><img src={IMG['poster.jpg']} alt="Avengers: Doomsday poster showing a cloaked Doctor Doom against green stained glass" /></div>
        </div>
      </div>

      <div className="wrap">
        <div className="split">
          <div className="img scan"><img src={IMG['doom1.jpg']} alt="Doctor Doom in a green hood with glowing eyes" /></div>
          <div>
            <p className="k">THE THREAT</p><h2>A ruler without equal.</h2>
            <p className="sub">Victor von Doom is a monarch, a sorcerer and the sharpest engineer alive. Every file we hold on him ends the same way: he is already three moves ahead.</p>
            <a className="btn ghost" href="#doom">READ THE FILE</a>
          </div>
        </div>
      </div>

      <div className="wrap" style={{ paddingTop: 0 }}>
        <p className="k">LATEST INTELLIGENCE</p><h2>Three signals worth tracking.</h2>
        <div className="intel">
          {intel.map((i) => (
            <div className="ic" key={i.title}>
              {i.image ? <img src={IMG[i.image]} alt={i.title} /> : <div className="play" aria-hidden="true"><i /></div>}
              <div>
                <h3>{i.title}</h3><p>{i.text}</p>
                {!i.image && <a className="btn" href={site.trailerUrl} target="_blank" rel="noopener noreferrer">WATCH ON YOUTUBE</a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
