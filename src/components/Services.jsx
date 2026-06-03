import { motion } from 'framer-motion';

export default function Services() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="services"
    >
      <svg className="curly-svg" width="120" height="160" viewBox="0 0 120 160" fill="none">
        <path d="M100 10 C60 40, 120 80, 60 120 C20 150, 60 160, 20 160" stroke="#f5a0a0" strokeWidth="2.5" fill="none"/>
      </svg>

      <h2>What we <span className="hl-green">can</span><br/>offer you!</h2>

      <div className="service-list">
        {[{
          desc: "Office of multiple\ninterest content",
          name: "Collaborative & partnership"
        }, {
          desc: "The hanger US Air force\ndigital experimental",
          name: "We talk about our weight"
        }, {
          desc: "Delta faucet content,\nsocial, digital",
          name: "Piloting digital confidence"
        }].map((service, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.02, backgroundColor: "#f9f9f9", paddingLeft: "12px", paddingRight: "12px" }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="service-row"
          >
            <div className="service-desc" style={{ whiteSpace: "pre-line" }}>{service.desc}</div>
            <div className="service-name">{service.name}</div>
            <div className="arrow-btn">→</div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
