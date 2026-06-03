export default function Testimonials() {
  return (
    <section className="testimonials reveal">
      <h2>What our customer<br/>says <span className="underline-orange">About Us</span></h2>

      <div className="testimonial-layout">
        <div className="testi-left">
          <img className="testi-avatar" src="https://randomuser.me/api/portraits/men/11.jpg" alt=""/>
          <img className="testi-avatar" src="https://randomuser.me/api/portraits/men/55.jpg" alt=""/>
          <img className="testi-avatar" src="https://randomuser.me/api/portraits/men/77.jpg" alt=""/>
        </div>

        <div className="quote-card">
          <span className="quote-icon">"</span>
          <p>Elementum delivered the site within the timeline as they requested.
             In the end, the client found a 50% increase in traffic within days
             since its launch. They also had an impressive ability to use technologies
             that the company hadn't used, which have also proved to be easy to use
             and reliable.</p>
          <span className="quote-close">"</span>
        </div>

        <div className="testi-right">
          <img className="testi-avatar" src="https://randomuser.me/api/portraits/women/22.jpg" alt=""/>
          <img className="testi-avatar" src="https://randomuser.me/api/portraits/men/33.jpg" alt=""/>
          <img className="testi-avatar-lg" src="https://randomuser.me/api/portraits/men/44.jpg" alt=""/>
        </div>
      </div>
    </section>
  );
}
