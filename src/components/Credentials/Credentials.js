import Image from 'next/image';
import { site, credentials } from '@/data/site';
import styles from './Credentials.module.css';

const PO_RESPONSIBILITIES = [
  { title: 'Backlog ownership', detail: 'Prioritised by value, groomed every sprint' },
  { title: 'Acceptance criteria', detail: 'Behaviour-driven, testable by QA' },
  { title: 'Stakeholder alignment', detail: 'Weekly demos, written decisions' },
];

export default function Credentials() {
  const { cspo } = site;

  return (
    <section id="credentials" className={`wrap ${styles.section}`} aria-labelledby="credentials-title">
      <div className="sectionHead">
        <div className="eyebrowStack">
          <span className="mono">Credentials</span>
          <h2 id="credentials-title">One credential of record, five that back it up.</h2>
        </div>
        <span className={`mono ${styles.headNote}`}>All six link to the issuer</span>
      </div>

      {/* CSPO lead card */}
      <article className={`card ${styles.lead}`} aria-label={cspo.title}>
        <div className={styles.leadCopy}>
          <div className={styles.leadTitleRow}>
            <Image src={cspo.badge} alt="" aria-hidden="true" width={88} height={88} className={styles.badge} />
            <div className={styles.leadTitleStack}>
              <span className={`mono ${styles.leadIssuer}`}>{cspo.issuer} · credential of record</span>
              <h3 className={styles.leadTitle}>{cspo.title}</h3>
              <span className={styles.leadMeta}>
                Issued {cspo.issued} · ID {cspo.id}
              </span>
            </div>
          </div>

          <p className={styles.leadPara}>
            The product owner is the single person accountable for what the team builds next and why. On
            Ops4Team and the 6sense website that meant owning the backlog, writing the acceptance criteria,
            and saying no to scope that did not earn its place in the sprint.
          </p>

          <ul className={styles.responsibilities}>
            {PO_RESPONSIBILITIES.map((r) => (
              <li key={r.title} className={styles.responsibility}>
                <span className={styles.respTitle}>{r.title}</span>
                <span className={styles.respDetail}>{r.detail}</span>
              </li>
            ))}
          </ul>

          <div className={styles.leadActions}>
            <a href={cspo.url} target="_blank" rel="noopener noreferrer" className="btn btnPrimary">
              Verify with Scrum Alliance
            </a>
            <a href="#work" className="textLink">
              See the two Product Owner projects →
            </a>
          </div>
        </div>

        <div className={styles.leadVisual}>
          <Image
            src={cspo.certificate}
            alt={`${cspo.title} certificate issued to ${site.name}`}
            width={880}
            height={620}
            sizes="(max-width: 900px) 90vw, 440px"
            className={styles.certificate}
          />
        </div>
      </article>

      {/* Supporting certificates */}
      <div className={`card ${styles.table}`}>
        <div className={`${styles.tableHead} ${styles.tableRow}`} aria-hidden="true">
          <span className="mono">Issuer</span>
          <span className="mono">Certificate</span>
          <span className="mono">Issued · ID</span>
          <span className={`mono ${styles.right}`}>Link</span>
        </div>
        {credentials.map((c) => (
          <a key={c.id} href={c.url} target="_blank" rel="noopener noreferrer" className={styles.tableRow}>
            <span className={styles.issuer}>{c.issuer}</span>
            <span className={styles.certTitle}>{c.title}</span>
            <span className={styles.certMeta}>
              {c.issued} · {c.credentialId}
            </span>
            <span className={`textLink ${styles.right}`}>Verify →</span>
          </a>
        ))}
      </div>
    </section>
  );
}
