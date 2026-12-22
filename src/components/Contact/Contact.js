import { site } from '@/data/site';
import styles from './Contact.module.css';

export default function Contact() {
  return (
    <>
      <section id="contact" className={styles.section} aria-labelledby="contact-title">
        <div className={`wrap ${styles.inner}`} data-reveal>
          <span className="mono">Contact</span>
          <h2 id="contact-title" className={styles.title}>
            Have a project that stopped moving? Let&apos;s talk for 30 minutes.
          </h2>
          <p className={styles.lead}>
            Hiring a PM, or need someone to audit and restart a stalled build. Either way, the first call is
            free and you leave with a written next step.
          </p>
          <div className={styles.ctas}>
            {/* <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn btnPrimary">
              Book a 30-minute call
            </a> */}
            <a href={`mailto:${site.email}`} className="btn btnGhost">
              {site.email}
            </a>
          </div>
          <ul className={styles.links}>
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            {/* <li>
              <a href={site.cv} download>
                Download CV (PDF)
              </a>
            </li> */}
          </ul>
        </div>
      </section>

      <footer className={`wrap ${styles.footer}`}>
        <span className="mono">© {new Date().getFullYear()} {site.name}</span>
        <span className="mono">Dhaka, Bangladesh · GMT+6</span>
      </footer>
    </>
  );
}
