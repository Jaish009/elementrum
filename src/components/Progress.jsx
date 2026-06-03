import { motion } from 'framer-motion';

export default function Progress() {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="progress-section"
    >
      <div className="progress-img-wrap">
        <div className="pink-triangle"></div>
        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=500&fit=crop" alt="progress"/>
      </div>
      <div className="progress-text">
        <h2><span className="hl-green" style={{borderRadius:'6px', padding:'2px 10px'}}>See</span> how we can help you progress</h2>
        <p>We add a layer of fearless insights and action that allows change
           makers to accelerate their progress in areas such as brand, design
           digital, comms and social research.</p>
        <a href="#" className="read-more">Read more &nbsp;</a>
      </div>
      <svg style={{position:'absolute', right:0, top:0, pointerEvents:'none', overflow:'visible'}} width="300" height="300" viewBox="0 0 300 300">
        <path d="M280 20 C200 80, 100 100, 20 280" stroke="#f5a0a0" strokeWidth="2.5" fill="none"/>
      </svg>
    </motion.section>
  );
}
