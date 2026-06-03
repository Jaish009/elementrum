export default function Hero() {
  return (
    <section className="hero">
      <svg className="shape-squiggle" viewBox="0 0 60 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 10 C10 30, 50 60, 30 90 C10 120, 50 130, 30 140" stroke="#111" strokeWidth="2.5" fill="none"/>
      </svg>
      <div className="shape-purple"></div>
      <div className="hero-headline-box">
        <h1>
          <span className="underline-yellow">The thinkers</span> and<br/>
          doers were <span className="hl-pink">changing</span><br/>
          the <span className="hl-green">status</span> Quo with
        </h1>
      </div>
      <p className="hero-sub">
        We are a team of strategists, designers communicators, researchers. Together,
        we believe that progress only happens when you refuse to play things safe.
      </p>
      <div className="team-circles">
        <div className="circle-wrap c1">
          <img src="https://randomuser.me/api/portraits/men/32.jpg" width="80" height="80" alt="team"/>
        </div>
        <div className="circle-wrap c2" style={{animationDelay:'0.3s'}}>
          <span className="name-tag tag-y">Vith Hackie</span>
          <img src="https://randomuser.me/api/portraits/men/45.jpg" width="110" height="110" alt="team"/>
        </div>
        <div className="circle-wrap c3" style={{animationDelay:'0.6s'}}>
          <img src="https://randomuser.me/api/portraits/men/12.jpg" width="90" height="90" alt="team"/>
        </div>
        <div className="circle-wrap c4" style={{animationDelay:'0.9s'}}>
          <span className="name-tag tag-g">Rekha Sree</span>
          <img src="https://randomuser.me/api/portraits/men/22.jpg" width="120" height="120" alt="team"/>
        </div>
        <div className="circle-wrap c5" style={{animationDelay:'1.1s'}}>
          <img src="https://randomuser.me/api/portraits/men/65.jpg" width="95" height="95" alt="team"/>
        </div>
        <div className="circle-wrap c6" style={{animationDelay:'0.5s'}}>
          <img src="https://randomuser.me/api/portraits/men/78.jpg" width="100" height="100" alt="team"/>
        </div>
        <div className="circle-wrap c7" style={{animationDelay:'0.8s'}}>
          <img src="https://randomuser.me/api/portraits/women/44.jpg" width="85" height="85" alt="team"/>
        </div>
      </div>
    </section>
  );
}
