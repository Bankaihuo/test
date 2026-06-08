import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import profile from '../data/profile';
import './Hero.css';

function Typewriter({ text, speed = 80 }) {
  const [displayed, setDisplayed] = useState('');
  const [cursor, setCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);

    const cursorBlink = setInterval(() => {
      setCursor((c) => !c);
    }, 530);

    return () => {
      clearInterval(timer);
      clearInterval(cursorBlink);
    };
  }, [text, speed]);

  return (
    <span>
      {displayed}
      <span className={`hero__cursor ${cursor ? '' : 'hero__cursor--hidden'}`}>|</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__content">
        {/* 浮动头像 */}
        <motion.div
          className="hero__avatar-wrapper"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          <div className="hero__avatar-ring" />
          <img src={profile.avatar} alt={profile.name} className="hero__avatar" />
          <div className="hero__avatar-glow" />
        </motion.div>

        {/* 姓名 */}
        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {profile.name}
        </motion.h1>

        {/* 职位 + 打字机效果 */}
        <motion.div
          className="hero__title-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <span className="hero__title">{profile.title}</span>
          <span className="hero__divider">·</span>
          <span className="hero__tagline">
            <Typewriter text={profile.tagline} speed={80} />
          </span>
        </motion.div>

        {/* 描述 */}
        <motion.p
          className="hero__description"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          探索技术与美学的交汇点，构建令人愉悦的数字产品
        </motion.p>

        {/* CTA 按钮 */}
        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          <a href="#contact" className="hero__btn hero__btn--primary">
            联系我
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a href="#about" className="hero__btn hero__btn--secondary">
            了解更多
          </a>
        </motion.div>

        {/* 滚动提示 */}
        <motion.div
          className="hero__scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ opacity: { delay: 1.5 }, y: { repeat: Infinity, duration: 2 } }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="8 15 12 19 16 15" />
          </svg>
        </motion.div>
      </div>

      {/* 背景光晕 */}
      <div className="hero__bg-orb hero__bg-orb--1" />
      <div className="hero__bg-orb hero__bg-orb--2" />
      <div className="hero__bg-orb hero__bg-orb--3" />
    </section>
  );
}
