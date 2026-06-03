import { motion } from 'framer-motion';

export default function Testimonials() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="testimonials"
    >
      <h2>What our customer<br/>says <span className="underline-orange">About Us</span></h2>

      <div className="testimonial-layout">
        <div className="testi-left">
          <motion.img whileHover={{ scale: 1.1 }} className="testi-avatar" src="https://randomuser.me/api/portraits/men/11.jpg" alt=""/>
          <motion.img whileHover={{ scale: 1.1 }} className="testi-avatar" src="https://randomuser.me/api/portraits/men/55.jpg" alt=""/>
          <motion.img whileHover={{ scale: 1.1 }} className="testi-avatar" src="https://randomuser.me/api/portraits/men/77.jpg" alt=""/>
        </div>

        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, type: "spring" }}
          className="quote-card"
        >
          <span className="quote-icon">"</span>
          <p>Elementum delivered the site within the timeline as they requested.
             In the end, the client found a 50% increase in traffic within days
             since its launch. They also had an impressive ability to use technologies
             that the company hadn't used, which have also proved to be easy to use
             and reliable.</p>
          <span className="quote-close">"</span>
        </motion.div>

        <div className="testi-right">
          <motion.img whileHover={{ scale: 1.1 }} className="testi-avatar" src="https://randomuser.me/api/portraits/women/22.jpg" alt=""/>
          <motion.img whileHover={{ scale: 1.1 }} className="testi-avatar" src="https://randomuser.me/api/portraits/men/33.jpg" alt=""/>
          <motion.img whileHover={{ scale: 1.1 }} className="testi-avatar-lg" src="https://randomuser.me/api/portraits/men/44.jpg" alt=""/>
        </div>
      </div>
    </motion.section>
  );
}
