'use client';

import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerInner}>
          <div className={styles.footerBrand}>
            <Link href="/" className={styles.footerLogo}>
              Seera
            </Link>
            <p className={styles.footerDesc}>
              Crafting meaningful digital experiences through thoughtful design.
              Let&apos;s build something amazing together.
            </p>
          </div>

          <div className={styles.footerNav}>
            <div className={styles.footerNavCol}>
              <h4>Navigation</h4>
              <ul>
                <li><Link href="/projects">Projects</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/services">Services</Link></li>
                <li><Link href="/contact">Contact</Link></li>
              </ul>
            </div>
            <div className={styles.footerNavCol}>
              <h4>Social</h4>
              <ul>
                <li><a href="#">Dribbble</a></li>
                <li><a href="#">Twitter / X</a></li>
                <li><a href="#">LinkedIn</a></li>
                <li><a href="#">Behance</a></li>
              </ul>
            </div>
            <div className={styles.footerNavCol}>
              <h4>Contact</h4>
              <ul>
                <li><a href="mailto:hello@seera.design">hello@seera.design</a></li>
                <li><a href="tel:+15551234567">+1 (555) 123-4567</a></li>
                <li><a href="#">Istanbul, Turkey</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p className={styles.footerCopy}>
            © {new Date().getFullYear()} <span>Seera</span>. All rights reserved.
          </p>
          <button className={styles.backToTop} onClick={scrollToTop} aria-label="Back to top">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 12V4M4 8l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
