import { motion } from 'framer-motion';
import profile from '../data/profile';
import './Contact.css';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
};

const contactItems = [
  {
    label: '邮箱',
    value: profile.contact.email,
    href: `mailto:${profile.contact.email}`,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
    color: '#6366f1',
  },
  {
    label: 'GitHub',
    value: profile.contact.github,
    href: profile.contact.github,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
    color: '#8b5cf6',
  },
  {
    label: '微信',
    value: profile.contact.wechat,
    href: null,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 10.9c2.37.44 4.3 2.14 4.3 4.61 0 2.77-2.57 5.02-5.73 5.02A6.3 6.3 0 0 1 3 19.3l-1.36.8.4-1.56A4.57 4.57 0 0 1 1 15.5c0-2.77 2.57-5.02 5.73-5.02.42 0 .84.04 1.27.12Z" />
        <path d="M18.2 6.5c2.55 0 4.8 1.74 4.8 3.8a3.55 3.55 0 0 1-1.6 3 3.55 3.55 0 0 1 .8 2.7 3.97 3.97 0 0 1-1.2 2.23l.3 1.2-1.02-.6a5.38 5.38 0 0 1-4.08.97" />
        <path d="M8.65 7.5c0-3.07 2.88-5.5 6.35-5.5 3.47 0 6.35 2.43 6.35 5.5 0 1.3-.57 2.5-1.5 3.5l.4 1.5-1.4-.8a6.3 6.3 0 0 1-3.9 1.3c-3.47 0-6.35-2.43-6.35-5.5Z" />
      </svg>
    ),
    color: '#06b6d4',
  },
  {
    label: '所在地',
    value: profile.contact.location,
    href: null,
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    color: '#ec4899',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="section-container">
        <motion.h2
          className="section-title"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
        >
          联系我
        </motion.h2>
        <motion.p
          className="section-subtitle"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={1}
        >
          期待与你的交流与合作
        </motion.p>

        <div className="contact__grid">
          {contactItems.map((item, i) => (
            <motion.div
              key={item.label}
              className="contact__card glass-card"
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              custom={2 + i}
            >
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="contact__card-inner">
                  <ContactCardContent item={item} />
                </a>
              ) : (
                <div className="contact__card-inner">
                  <ContactCardContent item={item} />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          className="contact__footer"
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          custom={6}
        >
          <p>© {new Date().getFullYear()} {profile.name}. Made with ❤️</p>
        </motion.div>
      </div>
    </section>
  );
}

function ContactCardContent({ item }) {
  return (
    <>
      <div className="contact__icon" style={{ color: item.color }}>
        {item.icon}
      </div>
      <div className="contact__info">
        <span className="contact__label">{item.label}</span>
        <span className="contact__value">{item.value}</span>
      </div>
      <div className="contact__card-glow" style={{ '--glow-color': item.color }} />
    </>
  );
}
