'use client';

import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className="container">
        <div className={styles.contactInner}>
          <div className={styles.contactLeft}>
            <p className="section-label">Get In Touch</p>
            <h2 className="section-title">Let&apos;s Work Together</h2>
            <p className={styles.contactDesc}>
              Have a project in mind or want to collaborate? I&apos;d love to hear from you.
              Let&apos;s create something extraordinary together.
            </p>

            <div className={styles.contactInfo}>
              <div className={styles.contactInfoItem}>
                <div className={styles.contactInfoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="M22 4L12 13L2 4"/>
                  </svg>
                </div>
                <div className={styles.contactInfoText}>
                  <span className={styles.contactInfoLabel}>Email</span>
                  <span className={styles.contactInfoValue}>hello@seera.design</span>
                </div>
              </div>

              <div className={styles.contactInfoItem}>
                <div className={styles.contactInfoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                  </svg>
                </div>
                <div className={styles.contactInfoText}>
                  <span className={styles.contactInfoLabel}>Phone</span>
                  <span className={styles.contactInfoValue}>+1 (555) 123-4567</span>
                </div>
              </div>

              <div className={styles.contactInfoItem}>
                <div className={styles.contactInfoIcon}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div className={styles.contactInfoText}>
                  <span className={styles.contactInfoLabel}>Location</span>
                  <span className={styles.contactInfoValue}>New York City, USA</span>
                </div>
              </div>
            </div>

            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="Dribbble">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.245.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a href="#" className={styles.socialLink} aria-label="Behance">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zM15.97 13.5h5.209c-.07-1.652-1.065-2.391-2.553-2.391-1.588 0-2.479.852-2.656 2.391zM9.5 17.5c1.729 0 2.5-.996 2.5-2.234 0-1.378-.98-2.266-2.5-2.266H5v4.5h4.5zM5 8h4c1.252 0 2-.883 2-2 0-1.25-.75-2-2-2H5v4zm-5 .5V3h9.5c2.474 0 4 1.79 4 3.75 0 1.75-.947 2.703-2.138 3.25C13.303 10.703 14 12.297 14 13.75 14 16.5 11.921 18 9.25 18H0V8.5z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className={styles.contactRight}>
            <form className={styles.contactForm} onSubmit={(e) => e.preventDefault()}>
              <h3 className={styles.formTitle}>Send a Message</h3>

              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  className={styles.formInput}
                  placeholder="John Doe"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-email">Your Email</label>
                <input
                  type="email"
                  id="contact-email"
                  className={styles.formInput}
                  placeholder="john@example.com"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-subject">Subject</label>
                <input
                  type="text"
                  id="contact-subject"
                  className={styles.formInput}
                  placeholder="Project inquiry"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  className={`${styles.formInput} ${styles.formTextarea}`}
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>

              <button type="submit" className={`btn-primary ${styles.formSubmit}`}>
                Send Message
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
