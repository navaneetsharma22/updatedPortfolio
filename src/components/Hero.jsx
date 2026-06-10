import Image from 'next/image';
import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">

      {/* Main Content Area */}
      <div className={styles.heroMain}>
        {/* RIGHT: Hero Content */}
        <div className={styles.heroContent}>
          <h1 className={styles.heroHeading}>
            Transforming Your
            <br />
            Ideas into <span className={styles.heroAccent}>Reality</span>
          </h1>
          <p className={styles.heroDesc}>
            Passionate about creating intuitive and engaging user experiences.
            Specialize in transforming ideas into beautifully crafted products.
          </p>

          <div className={styles.heroStats}>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNumber}>+12</span>
              <span className={styles.heroStatLabel}>Years of<br />Experience</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNumber}>+46</span>
              <span className={styles.heroStatLabel}>Projects<br />Completed</span>
            </div>
            <div className={styles.heroStat}>
              <span className={styles.heroStatNumber}>+20</span>
              <span className={styles.heroStatLabel}>Worldwide<br />Clients</span>
            </div>
          </div>

          <div className={styles.heroCtas}>
            <Link href="/contact" className={styles.ctaPrimary}>
              Let&apos;s Talk
            </Link>
            <Link href="/projects" className={styles.ctaOutline}>
              My Work
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>


    </section>
  );
}
