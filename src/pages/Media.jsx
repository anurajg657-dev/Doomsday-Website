import media from '../data/media.json';
import site from '../data/site.json';
import { IMG } from '../assets/images';

export default function Media({ onOpen }) {
  return (
    <div className="wrap">
      <p className="k">MEDIA ARCHIVE</p><h2>Posters and artwork.</h2>
      <p className="sub">Select an image to enlarge it. The official trailer will be linked here once it is released.</p>
      <div className="panel" style={{ marginBottom: 30, maxWidth: 640 }}>
        <h3>Trailer</h3>
        <p className="sub" style={{ margin: '8px 0 16px' }}>The Doomsday trailer opens on YouTube in a new tab.</p>
        <a className="btn" href={site.trailerUrl} target="_blank" rel="noopener noreferrer">WATCH ON YOUTUBE</a>
      </div>
      <div className="gal">
        {media.map((m) => (
          <button
            type="button"
            key={m.key}
            onClick={() => onOpen({ src: IMG[m.file], caption: m.caption })}
          >
            <div className="img"><img src={IMG[m.file]} alt={m.caption} /></div>
            <small>{m.caption}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
