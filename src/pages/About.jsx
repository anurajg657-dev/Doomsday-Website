import site from '../data/site.json';

export default function About() {
  return (
    <div className="wrap" style={{ maxWidth: 760 }}>
      <p className="k">PROJECT CODENAME: DOOMSDAY</p><h2>About this fan project.</h2>
      <p className="sub">Doomsday is an unofficial fan-made site that treats the film like a classified intelligence file. Built with love for the Marvel multiverse.</p>
      <div className="panel"><p>{site.disclaimer} Artwork shown is fan or concept art used for design illustration; swap in licensed or original art before any public release.</p></div>
      <p className="quote" style={{ marginTop: 40 }}>Every universe has an end. This is theirs.</p>
    </div>
  );
}
