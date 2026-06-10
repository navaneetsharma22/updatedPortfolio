import Image from 'next/image';
import styles from './FeaturedWork.module.css';

const projects = [
  {
    title: 'Nova Banking App',
    desc: 'A complete mobile banking experience redesigned with focus on simplicity and trust.',
    tags: ['UI/UX', 'Mobile App'],
    image: '/images/project-1.png',
  },
  {
    title: 'Luxe Brand Website',
    desc: 'E-commerce platform for a premium fashion brand with immersive product experiences.',
    tags: ['Web Design', 'Branding'],
    image: '/images/project-2.png',
  },
  {
    title: 'FitPulse Tracker',
    desc: 'Fitness tracking application with intuitive workout logging and progress visualization.',
    tags: ['UI/UX', 'Health Tech'],
    image: '/images/project-3.png',
  },
  {
    title: 'Tastely Food Delivery',
    desc: 'Food delivery platform connecting users with local restaurants, designed for delight.',
    tags: ['Product Design', 'Mobile App'],
    image: '/images/project-4.png',
    large: true,
  },
];

export default function FeaturedWork() {
  return (
    <section className={styles.featuredWork} id="work">
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <p className="section-label">Portfolio</p>
            <h2 className="section-title">Recent Projects<br/>and <span style={{ color: 'var(--accent-purple)' }}>Achievements</span></h2>
            <p className="section-subtitle">
              A curated selection of projects that showcase my design philosophy and approach.
            </p>
          </div>
          <a href="#work" className="btn-outline">
            View All Projects
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>

        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <div
              key={index}
              className={`${styles.projectCard} ${project.large ? styles.projectCardLarge : ''}`}
            >
              <div className={styles.projectImageWrap}>
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                />
                <div className={styles.projectOverlay}>
                  <div className={styles.projectArrow}>
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                      <path d="M4 12L12 4M12 4H5M12 4v7" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </div>
              </div>
              <div className={styles.projectInfo}>
                <div className={styles.projectTags}>
                  {project.tags.map((tag) => (
                    <span key={tag} className={styles.projectTag}>{tag}</span>
                  ))}
                </div>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDesc}>{project.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
