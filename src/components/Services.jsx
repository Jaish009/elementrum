export default function Services() {
  return (
    <section className="services reveal">
      <svg className="curly-svg" width="120" height="160" viewBox="0 0 120 160" fill="none">
        <path d="M100 10 C60 40, 120 80, 60 120 C20 150, 60 160, 20 160" stroke="#f5a0a0" strokeWidth="2.5" fill="none"/>
      </svg>

      <h2>What we <span className="hl-green">can</span><br/>offer you!</h2>

      <div className="service-list">
        <div className="service-row">
          <div className="service-desc">Office of multiple<br/>interest content</div>
          <div className="service-name">Collaborative &amp; partnership</div>
          <div className="arrow-btn">→</div>
        </div>
        <div className="service-row">
          <div className="service-desc">The hanger US Air force<br/>digital experimental</div>
          <div className="service-name">We talk about our weight</div>
          <div className="arrow-btn">→</div>
        </div>
        <div className="service-row">
          <div className="service-desc">Delta faucet content,<br/>social, digital</div>
          <div className="service-name">Piloting digital confidence</div>
          <div className="arrow-btn">→</div>
        </div>
      </div>
    </section>
  );
}
