import { motion } from 'framer-motion';
import profile from '../data/profile';
import './About.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: 'easeOut' },
  }),
};

export default function About() {
  const paragraphs = profile.about.trim().split('\n\n');

  return (
    <section id="about" className="about">
      <div className="section-container">
        <motion.h2
          className="section-title"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
        >
          关于我
        </motion.h2>
        <motion.p
          className="section-subtitle"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={1}
        >
          每一段经历，都是成长的印记
        </motion.p>

        <motion.div
          className="about__card glass-card"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={2}
        >
          <div className="about__card-inner">
            <div className="about__icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            {paragraphs.map((text, i) => (
              <motion.p
                key={i}
                className="about__text"
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                custom={3 + i}
              >
                {text.trim()}
              </motion.p>
            ))}
          </div>

          {/* 装饰角标 */}
          <div className="about__corner about__corner--tl" />
          <div className="about__corner about__corner--br" />
        </motion.div>
      </div>
    </section>
  );
}
