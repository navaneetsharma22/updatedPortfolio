import styles from './Testimonials.module.css';

const testimonials = [
  {
    text: 'Sara transformed our entire digital presence. Her attention to detail and understanding of user psychology is exceptional. The results exceeded all our expectations.',
    name: 'Alex Johnson',
    role: 'CEO, TechFlow Inc.',
    initials: 'AJ',
    rating: 5,
  },
  {
    text: 'Working with Sara was an absolute pleasure. She took our vague ideas and turned them into a stunning, functional design that our users love. Truly a world-class designer.',
    name: 'Maria Chen',
    role: 'Product Manager, Droplet',
    initials: 'MC',
    rating: 5,
  },
  {
    text: 'The level of creativity and professionalism Sara brings to every project is remarkable. She doesn\'t just design — she crafts experiences that leave lasting impressions.',
    name: 'David Park',
    role: 'Founder, Novalabs',
    initials: 'DP',
    rating: 5,
  },
  {
    text: 'Sara has an incredible ability to balance aesthetics with usability. Our conversion rates improved by 40% after her redesign. Can\'t recommend her enough!',
    name: 'Emily Ross',
    role: 'Marketing Dir., Bloom',
    initials: 'ER',
    rating: 5,
  },
  {
    text: 'Her design process is thorough and collaborative. Sara kept us involved at every step while delivering work that was consistently outstanding in quality.',
    name: 'James Liu',
    role: 'CTO, CloudSync',
    initials: 'JL',
    rating: 5,
  },
  {
    text: 'From brand identity to full product design, Sara handles it all with grace and expertise. She\'s now our go-to designer for every major project we undertake.',
    name: 'Sophie Williams',
    role: 'VP Design, Artisan Co.',
    initials: 'SW',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials} id="testimonials">
      <div className="container">
        <div className={styles.testimonialsHeader}>
          <p className="section-label" style={{ justifyContent: 'center' }}>Testimonials</p>
          <h2 className="section-title">What Clients Say</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            Hear from the amazing people I&apos;ve had the privilege to work with.
          </p>
        </div>

        <div className={styles.testimonialsGrid}>
          {testimonials.map((t, index) => (
            <div key={index} className={styles.testimonialCard}>
              <span className={styles.quoteIcon}>&ldquo;</span>
              <div className={styles.stars}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className={styles.star}>★</span>
                ))}
              </div>
              <p className={styles.testimonialText}>{t.text}</p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorAvatar}>{t.initials}</div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{t.name}</span>
                  <span className={styles.authorRole}>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
