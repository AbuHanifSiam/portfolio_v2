import Link from 'next/link';
import Image from 'next/image';
import { projects, otherProjects } from '@/data/projects';
import styles from './CaseStudies.module.css';

export default function CaseStudies() {
  return (
    <section id="work" className={`wrap ${styles.section}`} aria-labelledby="work-title">
      <div className={`sectionHead ${styles.head}`} data-reveal>
        <div className="eyebrowStack">
          <span className="mono">Case studies</span>
          <h2 id="work-title">What I was handed, what I changed, what shipped.</h2>
        </div>
        <span className={`mono ${styles.headNote}`}>Each one: challenge → strategy → results</span>
      </div>

      <div className={styles.grid}>
        {projects.map((project, i) => (
          <Link
            key={project.id}
            href={`/case-studies/${project.id}`}
            className={`card ${styles.card}`}
            data-reveal
            style={{ '--i': i }}
          >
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

        <div className={styles.others} data-reveal>
          {otherProjects.map((p) => (
            <article key={p.name} className={`card ${styles.current}`}>
              <p className={p.status === 'In progress' ? styles.statusLive : styles.status}>{p.status}</p>
              <h3 className={styles.otherTitle}>{p.name}</h3>
              <p className={styles.cardSummary}>{p.summary}</p>
              <p className={styles.otherMeta}>
                {p.role} · {p.period}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
