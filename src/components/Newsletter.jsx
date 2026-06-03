export default function Newsletter() {
  return (
    <section className="newsletter reveal">
      <svg className="nl-arrow" width="100" height="80" viewBox="0 0 100 80" fill="none">
        <path d="M10 10 C30 10, 50 40, 60 70" stroke="#e63946" strokeWidth="2" fill="none"/>
        <path d="M50 60 L60 70 L55 58" stroke="#e63946" strokeWidth="2" fill="none"/>
        <path d="M40 10 C60 10, 80 40, 90 70" stroke="#e63946" strokeWidth="2" fill="none"/>
        <path d="M80 60 L90 70 L85 58" stroke="#e63946" strokeWidth="2" fill="none"/>
      </svg>

      <h2>Subscribe to<br/>our newsletter</h2>
      <p>To seek out and deliver extraordinary human-<br/>centric innovations.</p>
      <button className="subscribe-btn">Subscribe Now</button>
      <div className="nl-purple"></div>
    </section>
  );
}
