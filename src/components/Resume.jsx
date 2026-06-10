import styles from './Resume.module.css';

export default function Resume() {
  const experiences = [
    {
      id: 1,
      role: 'SR. MERN FULL STACK DEVELOPER',
      company: 'Bitmax Technology',
      badge: 'FULL-TIME',
      date: 'Sep 2025 - Present',
      skills: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'TypeScript', 'Tailwind', 'Docker', 'Nginx', 'AWS'],
      description: 'Architected a production-grade Live Chat CRM platform using the MERN stack with real-time communication (chat, calling, email). Implemented multi-tenant architecture with ACL-based access control and isolated data environments per organization.',
      bullets: [
        'Built a WebSocket-powered real-time messaging engine using Socket.IO with queue-based delivery and read-receipt tracking.',
        'Engineered a role-based permission system (Super Admin, Admin, Agent) with dynamic route guards and privilege escalation prevention.',
        'Integrated third-party email and calling APIs within a unified agent dashboard, improving team efficiency and response times.',
        'Optimized MongoDB schemas with indexed queries and aggregation pipelines for faster API responses under high load.'
      ]
    }
  ];

  const education = [
    {
      id: 1,
      degree: 'Master of Interaction Design',
      school: 'Carnegie Mellon University',
      date: '2014 - 2016',
      description: 'Focus on human-computer interaction, usability testing, and accessible design principles.'
    },
    {
      id: 2,
      degree: 'Bachelor of Computer Science',
      school: 'MIT',
      date: '2010 - 2014',
      description: 'Minor in Cognitive Science. Graduated with honors. Led the design club.'
    }
  ];

  return (
    <section className={styles.resume} id="resume">
      <div className={styles.resumeContainer}>
        
        {/* Experience Column */}
        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <div className={styles.iconBox}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </div>
            <h2 className="section-title" style={{ marginBottom: 0, fontSize: '32px' }}>Experience</h2>
          </div>
          
          <div className={styles.timeline}>
            {experiences.map((exp) => (
              <div key={exp.id} className={styles.expCard}>
                <div className={styles.expHeader}>
                  <div className={styles.expCompanyGroup}>
                    <h3 className={styles.expCompany}>{exp.company}</h3>
                    {exp.badge && <span className={styles.expBadge}>{exp.badge}</span>}
                  </div>
                  <div className={styles.expDate}>{exp.date}</div>
                </div>
                
                <h4 className={styles.expRole}>{exp.role}</h4>
                
                {exp.skills && (
                  <div className={styles.expSkillsSection}>
                    <span className={styles.expSkillsLabel}>TECHNOLOGIES AND SKILLS</span>
                    <div className={styles.expSkillsList}>
                      {exp.skills.map(skill => (
                        <div key={skill} className={styles.expSkillIcon} title={skill}>
                          {skill.substring(0, 2)}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <p className={styles.expDesc}>{exp.description}</p>
                
                {exp.bullets && (
                  <div className={styles.expBullets}>
                    {exp.bullets.map((bullet, idx) => (
                      <p key={idx} className={styles.expBulletItem}>{bullet}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <div className={styles.iconBox}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <h2 className="section-title" style={{ marginBottom: 0, fontSize: '32px' }}>Education</h2>
          </div>
          
          <div className={styles.timeline}>
            {education.map((edu) => (
              <div key={edu.id} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineDate}>{edu.date}</div>
                <h3 className={styles.timelineRole}>{edu.degree}</h3>
                <p className={styles.timelineCompany}>{edu.school}</p>
                <p className={styles.timelineDesc}>{edu.description}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
