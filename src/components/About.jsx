
import Link from 'next/link';
import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className="container">
        <div className={styles.aboutInner}>


          <div className={styles.aboutContent}>
            <p className="section-label">About Me</p>
            <h2 className="section-title">Designing with purpose &amp; passion</h2>
            <p className={styles.aboutText}>
              I&apos;m Aabraham, a product designer and developer based in Istanbul, Turkey.
              I bring a unique blend of artistic vision and strategic thinking to every project,
              ensuring each design not only looks beautiful but delivers meaningful results.
            </p>
            <p className={styles.aboutHighlight}>
              &ldquo;Great design is not just about how it looks — it&apos;s about how it works
              and how it makes people feel.&rdquo;
            </p>
            <div className={styles.aboutStats}>
              <div className={styles.aboutStatItem}>
                <span className={styles.aboutStatNum}>50+</span>
                <span className={styles.aboutStatLabel}>Projects Done</span>
              </div>
              <div className={styles.aboutStatItem}>
                <span className={styles.aboutStatNum}>30+</span>
                <span className={styles.aboutStatLabel}>Happy Clients</span>
              </div>
              <div className={styles.aboutStatItem}>
                <span className={styles.aboutStatNum}>12</span>
                <span className={styles.aboutStatLabel}>Awards Won</span>
              </div>
            </div>
            <div className={styles.aboutCta}>
              <Link href="/contact" className="btn-primary">
                Get In Touch
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <a href="#" className="btn-outline">Download CV</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
