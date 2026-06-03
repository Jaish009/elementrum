import { motion } from 'framer-motion';

export default function About() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="about"
    >
      <div className="pink-blob"></div>
      <div className="about-card">
        <div className="about-text">
          <h2>Tomorrow should be <span className="hl-green" style={{borderRadius:'6px'}}>better than today</span></h2>
          <p>We are a team of strategists, designers communicators, researchers.
             Together, we believe that progress only happens when you refuse
             to play things safe.</p>
          <a href="#" className="read-more">Read more &nbsp;</a>
        </div>
        <div className="about-img-wrap">
          <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face" alt="about"/>
          <div className="red-rect"></div>
        </div>
      </div>
    </motion.section>
  );
}
