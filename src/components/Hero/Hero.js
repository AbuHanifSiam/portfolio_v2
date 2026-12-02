import Image from 'next/image';
import { site } from '@/data/site';
import styles from './Hero.module.css';

export default function Hero() {
  const { cspo } = site;

  return (
    <section id="top" className={`wrap ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <span className="mono">
          {site.role} · {site.location}
        </span>
        <h1 id="hero-title" className={styles.headline}>
          I take over stalled software projects and get them{' '}
          <span className={styles.accent}>shipping again.</span>
        </h1>
        <p className={styles.lead}>
          Four products delivered as project manager or product owner. Three are live today. I run the
          backlog, the sprint, and the hard conversations in between.
        </p>
        <div className={styles.ctas}>
          <a href="#work" className="btn btnPrimary">
            See the case studies
          </a>
          {/* <a href={site.cv} download className="btn btnGhost">
            Download CV
          </a> */}
        </div>
      </div>

      <div className={styles.visual}>
        <div className={styles.frame}>
          <Image
            src={site.photo}
            alt={site.name}
            fill
            priority
            sizes="(max-width: 900px) 280px, 380px"
            className={styles.photo}
          />
        </div>

        <a href={cspo.url} target="_blank" rel="noopener noreferrer" className={styles.seal}>
          <Image src={cspo.badge} alt="" aria-hidden="true" width={56} height={56} className={styles.sealBadge} />
          <span className={styles.sealText}>
            <span className={`mono ${styles.sealIssuer}`}>{cspo.issuer}</span>
            <span className={styles.sealTitle}>{cspo.title}</span>
            <span className={styles.sealMeta}>ID {cspo.id} · verify →</span>
          </span>
        </a>

        <span className={styles.status}>
          <span className="liveDot" aria-hidden="true" />
          Open to PM roles
        </span>
      </div>
    </section>
  );
}
