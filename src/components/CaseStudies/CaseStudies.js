import Link from 'next/link';
import Image from 'next/image';
import { projects, currentProject } from '@/data/projects';
import styles from './CaseStudies.module.css';

export default function CaseStudies() {
  return (
    <section id="work" className={`wrap ${styles.section}`} aria-labelledby="work-title">
      <div className={`sectionHead ${styles.head}`}>
        <div className="eyebrowStack">
          <span className="mono">Case studies</span>
          <h2 id="work-title">What I was handed, what I changed, what shipped.</h2>
        </div>
        <span className={`mono ${styles.headNote}`}>Each one: challenge → strategy → results</span>
      </div>

      <div className={styles.grid}>
        {projects.map((project) => (
          <Link key={project.id} href={`/case-studies/${project.id}`} className={`card ${styles.card}`}>
            <div className={styles.cardTop}>
              <Image src={project.logo} alt={project.name} width={140} height={32} className={styles.logo} />
              <span className={`mono ${styles.tag}`}>{project.tag}</span>
            </div>

            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{project.name}</h3>
              <p className={styles.cardSummary}>{project.summary}</p>
            </div>

            <dl className={styles.metrics}>
              {project.highlights.map((m) => (
                <div key={m.label} className={styles.metric}>
                  <dt className="srOnly">{m.label}</dt>
                  <dd className={styles.metricValue}>{m.value}</dd>
                  <dd className={styles.metricLabel} aria-hidden="true">
                    {m.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className={styles.cardFoot}>
              <span className={`mono ${styles.cardMeta}`}>
                {project.role} · {project.period}
              </span>
              <span className={`textLink ${styles.cardLink}`}>Read case study →</span>
            </div>
          </Link>
        ))}
      </div>

      <article className={`card ${styles.current}`}>
        <div className={styles.cardBody}>
          <h3 className={styles.cardTitle}>{currentProject.name}</h3>
          <p className={styles.cardSummary}>{currentProject.summary}</p>
        </div>
        <div className={styles.currentMeta}>
          <span className={styles.currentStatus}>In progress</span>
          <span className="mono">
            {currentProject.role} · {currentProject.period}
          </span>
        </div>
      </article>
    </section>
  );
}
