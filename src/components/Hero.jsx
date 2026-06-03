import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
  };

  const circleVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <section className="hero">
      <motion.svg 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 0.7, x: 0 }}
        transition={{ duration: 1 }}
        className="shape-squiggle" viewBox="0 0 60 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M30 10 C10 30, 50 60, 30 90 C10 120, 50 130, 30 140" stroke="#111" strokeWidth="2.5" fill="none"/>
      </motion.svg>
      <motion.div 
        initial={{ opacity: 0, rotate: 0 }}
        animate={{ opacity: 1, rotate: 20 }}
        transition={{ duration: 1 }}
        className="shape-purple" 
      />
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="hero-headline-box"
      >
        <motion.h1 variants={itemVariants}>
          <span className="underline-yellow">The thinkers</span> and<br/>
          doers were <span className="hl-pink">changing</span><br/>
          the <span className="hl-green">status</span> Quo with
        </motion.h1>
      </motion.div>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="hero-sub"
      >
        We are a team of strategists, designers communicators, researchers. Together,
        we believe that progress only happens when you refuse to play things safe.
      </motion.p>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="team-circles"
      >
        <motion.div variants={circleVariants} className="circle-wrap c1">
          <img src="https://randomuser.me/api/portraits/men/32.jpg" width="80" height="80" alt="team"/>
        </motion.div>
        <motion.div variants={circleVariants} className="circle-wrap c2">
          <span className="name-tag tag-y">Vith Hackie</span>
          <img src="https://randomuser.me/api/portraits/men/45.jpg" width="110" height="110" alt="team"/>
        </motion.div>
        <motion.div variants={circleVariants} className="circle-wrap c3">
          <img src="https://randomuser.me/api/portraits/men/12.jpg" width="90" height="90" alt="team"/>
        </motion.div>
        <motion.div variants={circleVariants} className="circle-wrap c4">
          <span className="name-tag tag-g">Rekha Sree</span>
          <img src="https://randomuser.me/api/portraits/men/22.jpg" width="120" height="120" alt="team"/>
        </motion.div>
        <motion.div variants={circleVariants} className="circle-wrap c5">
          <img src="https://randomuser.me/api/portraits/men/65.jpg" width="95" height="95" alt="team"/>
        </motion.div>
        <motion.div variants={circleVariants} className="circle-wrap c6">
          <img src="https://randomuser.me/api/portraits/men/78.jpg" width="100" height="100" alt="team"/>
        </motion.div>
        <motion.div variants={circleVariants} className="circle-wrap c7">
          <img src="https://randomuser.me/api/portraits/women/44.jpg" width="85" height="85" alt="team"/>
        </motion.div>
      </motion.div>
    </section>
  );
}
