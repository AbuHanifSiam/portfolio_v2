import { timeline, skills } from '@/data/site';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={`wrap ${styles.inner}`} data-reveal>
        <span className="mono">About</span>

        <div className={styles.grid}>
          <div className={styles.copy}>
            <h2 id="about-title" className={styles.title}>
              A developer&apos;s background, a project manager&apos;s job.
            </h2>
            <p className={styles.para}>
              I studied computer science at BRAC University and spent my final year building an intrusion
              detection and prevention system. That is why engineers can talk to me about a GraphQL layer or
              a WebRTC module without translating first.
            </p>
            <p className={styles.para}>
              Today I write the PRDs and user stories at 6sense HQ, run sprints across engineering, design and
              QA, and chase the risks and dependencies before they become delays. One of those
              projects is EasyGig, which reached me from another team with every feature half-finished.
            </p>
            <ul className={styles.tags} aria-label="Skills and tools">
              {skills.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className={`card ${styles.rail}`}>
            <div className={styles.railHead}>
              <span className={`mono ${styles.railHeadLabel}`}>Timeline</span>
              <span className="mono">2021 → now</span>
            </div>
            {timeline.map((row) => (
              <div key={row.label} className={styles.row}>
                <span className={`mono ${row.current ? styles.rowLabelNow : ''}`}>{row.label}</span>
                <div className={styles.rowBody}>
                  {row.items ? (
                    row.items.map((item) => (
                      <div key={item.title} className={styles.rowItem}>
                        <span className={styles.rowTitle}>{item.title}</span>
                        <span className={styles.rowDetail}>{item.detail}</span>
                      </div>
                    ))
                  ) : (
                    <div className={styles.rowItem}>
                      <span className={styles.rowTitle}>{row.title}</span>
                      <span className={styles.rowDetail}>{row.detail}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
