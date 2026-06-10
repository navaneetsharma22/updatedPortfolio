import styles from './Skills.module.css';

const skillsRow1 = [
  { name: 'Figma', icon: '🎨' },
  { name: 'Photoshop', icon: '🖼️' },
  { name: 'Illustrator', icon: '✏️' },
  { name: 'Sketch', icon: '💎' },
  { name: 'After Effects', icon: '🎬' },
  { name: 'Blender', icon: '🧊' },
  { name: 'Framer', icon: '⚡' },
  { name: 'Webflow', icon: '🌊' },
  { name: 'InVision', icon: '📱' },
  { name: 'Principle', icon: '🔄' },
];

const skillsRow2 = [
  { name: 'HTML/CSS', icon: '🌐' },
  { name: 'JavaScript', icon: '⚙️' },
  { name: 'React', icon: '⚛️' },
  { name: 'Tailwind', icon: '🎯' },
  { name: 'Next.js', icon: '▲' },
  { name: 'Node.js', icon: '🟢' },
  { name: 'TypeScript', icon: '🔷' },
  { name: 'Git', icon: '🔀' },
  { name: 'Notion', icon: '📓' },
  { name: 'Slack', icon: '💬' },
];

export default function Skills() {
  const renderSkills = (skills) => (
    <>
      {skills.map((skill) => (
        <div key={skill.name} className={styles.skillItem}>
          <span className={styles.skillIcon}>{skill.icon}</span>
          <span className={styles.skillName}>{skill.name}</span>
        </div>
      ))}
    </>
  );

  return (
    <section className={styles.skills}>
      <div className={styles.skillsHeader}>
        <div className="container">
          <p className="section-label" style={{ justifyContent: 'center' }}>Skills & Tools</p>
          <h2 className="section-title">My Tech Arsenal</h2>
          <p className="section-subtitle" style={{ margin: '0 auto' }}>
            The tools and technologies I use to bring designs to life.
          </p>
        </div>
      </div>

      <div className={styles.marqueeWrap}>
        <div className={styles.marqueeTrack}>
          {renderSkills(skillsRow1)}
          {renderSkills(skillsRow1)}
        </div>
      </div>

      <div className={styles.marqueeWrap} style={{ marginTop: '16px' }}>
        <div className={`${styles.marqueeTrack} ${styles.marqueeTrackReverse}`}>
          {renderSkills(skillsRow2)}
          {renderSkills(skillsRow2)}
        </div>
      </div>
    </section>
  );
}
