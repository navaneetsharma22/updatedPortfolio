import styles from './Services.module.css';

const services = [
  {
    icon: '🎨',
    title: 'UI/UX Design',
    desc: 'Crafting intuitive and visually compelling user interfaces that drive engagement and deliver results.',
    features: ['User Research', 'Wireframing', 'Prototyping', 'Usability Testing'],
  },
  {
    icon: '🖥️',
    title: 'Web Design',
    desc: 'Building responsive, modern websites that captivate audiences and provide seamless digital experiences.',
    features: ['Responsive Layout', 'Interactive Design', 'CMS Integration', 'Performance Optimization'],
  },
  {
    icon: '📱',
    title: 'Mobile App Design',
    desc: 'Designing mobile-first experiences that users love, with a focus on simplicity and delight.',
    features: ['iOS & Android', 'Design Systems', 'Micro-Animations', 'Accessibility'],
  },
  {
    icon: '✨',
    title: 'Brand Identity',
    desc: 'Creating cohesive brand identities that tell your story and resonate with your target audience.',
    features: ['Logo Design', 'Style Guides', 'Typography', 'Color Systems'],
  },
  {
    icon: '🎬',
    title: 'Motion Design',
    desc: 'Bringing interfaces to life through thoughtful animations and micro-interactions.',
    features: ['UI Animations', 'Transitions', 'Lottie Animations', 'Video Editing'],
  },
  {
    icon: '🚀',
    title: 'Design Strategy',
    desc: 'Aligning design decisions with business goals through research-driven strategic planning.',
    features: ['Design Audits', 'Competitive Analysis', 'Design Workshops', 'Product Roadmaps'],
  },
];

const CheckIcon = () => (
  <svg viewBox="0 0 12 12" fill="none">
    <path d="M2.5 6L5 8.5L9.5 3.5" stroke="#914bf1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function Services() {
  return (
    <section className={styles.services} id="services">
      <div className="container">
        <div className={styles.servicesHeader}>
          <p className="section-label" style={{ justifyContent: 'center' }}>What I Do</p>
          <h2 className="section-title">My Services</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            End-to-end design solutions tailored to your unique needs and objectives.
          </p>
        </div>

        <div className={styles.servicesGrid}>
          {services.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>{service.icon}</div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDesc}>{service.desc}</p>
              <div className={styles.serviceFeatures}>
                {service.features.map((feature) => (
                  <div key={feature} className={styles.serviceFeature}>
                    <span className={styles.serviceFeatureIcon}>
                      <CheckIcon />
                    </span>
                    {feature}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
