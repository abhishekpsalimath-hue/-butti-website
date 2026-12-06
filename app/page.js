const ventures = [
  { n: '01', name: 'BUTTI', field: 'Community & learning', copy: 'A space for creators, educators and curious minds to learn, share and grow.', logo: '/logos/butti.svg' },
  { n: '02', name: 'Aahana AI', field: 'Artificial intelligence', copy: 'An intelligent universe designed to help people think, create and move forward.', logo: '/logos/aahana.svg' },
  { n: '03', name: 'BANDI', field: 'Mobility', copy: 'Smarter everyday journeys, built around clarity, access and better travel.', logo: '/logos/bandi.svg' },
  { n: '04', name: 'SavorA', field: 'Food & dining', copy: 'Bringing memorable food experiences closer to everyday life.', logo: '/logos/savora.svg' },
  { n: '05', name: 'NESTORA', field: 'Real estate', copy: 'A considered approach to places, property and the spaces we call our own.', logo: '/logos/nestora.svg' },
  { n: '06', name: 'ZomaS', field: 'Enterprise technology', copy: 'Connected business software for the systems that help organisations run.', logo: '/logos/zomas.svg' },
];

export default function Home() {
  return <main>
    <nav className="nav"><a className="wordmark" href="#"><img src="/logos/saarth.svg" alt="SAARTH Technologies" /></a><div className="navlinks"><a href="#ventures">Ventures</a><a href="#about">About</a><a href="#contact">Contact</a></div></nav>
    <section className="hero"><div className="eyebrow"><i/> AN INDEPENDENT VENTURE BUILDER</div><h1>Infinite<br/><em>possibilities.</em></h1><p className="lead">Ideas with purpose. Built to move the world forward.</p><a className="textlink" href="#ventures">Explore our ventures <b>↘</b></a><div className="hero-orbit"><div className="orbit o1"/><div className="orbit o2"/><div className="core">S</div><span className="orbit-label">SAARTH<br/>TECHNOLOGIES</span></div><div className="hero-foot"><span>01 — 06 / VENTURE PORTFOLIO</span><span>BUILT FOR WHAT'S NEXT</span></div></section>
    <section className="intro" id="about"><div className="eyebrow">01 / OUR APPROACH</div><div><h2>We build what<br/>moves <em>things forward.</em></h2><p>SAARTH brings together distinct ventures united by a simple belief: meaningful progress comes from solving real problems with clarity, care and conviction.</p></div></section>
    <section className="portfolio" id="ventures"><div className="section-head"><div><div className="eyebrow">02 / THE PORTFOLIO</div><h2>Different worlds.<br/><em>One direction.</em></h2></div><p>Six ventures. Distinct missions.<br/>A shared ambition to make a difference.</p></div><div className="cards">{ventures.map(v=><article className="venture" key={v.n}><div className="cardtop"><span>{v.n} / 06</span><span className="mark"><img src={v.logo} alt={`${v.name} logo`} /></span></div><div className="cardbody"><div className="field">{v.field}</div><h3>{v.name}</h3><p>{v.copy}</p></div><div className="cardbottom"><span>SAARTH VENTURE</span><span>↗</span></div></article>)}</div></section>
    <section className="manifesto"><div className="eyebrow">03 / THE BELIEF</div><h2>Progress isn't<br/>one big idea.<br/><em>It's what we build next.</em></h2><p>Curiosity in the beginning. Discipline in the doing. Purpose in the outcome.</p></section>
    <footer id="contact"><div className="footer-top"><a className="wordmark" href="#"><img src="/logos/saarth.svg" alt="SAARTH Technologies" /></a><a className="textlink" href="mailto:hello@saarth.tech">Start a conversation ↗</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SAARTH Technologies Pvt. Ltd.</span><span>INFINITE POSSIBILITIES.</span></div></footer>
  </main>;
}
