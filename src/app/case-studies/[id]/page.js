import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects, getProject, getNextProject, toDisplayDomain } from '@/data/projects';
import { site } from '@/data/site';
import Showcase from './Showcase';
import styles from './page.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) return {};
  return {
    title: `${project.name} case study`,
    description: project.headline,
    openGraph: {
      title: `${project.name} case study | ${site.name}`,
      description: project.headline,
      images: project.websiteImages?.[0]?.src ? [{ url: project.websiteImages[0].src }] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }) {
  const { id } = await params;
  const project = getProject(id);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.id === id);
  const next = getNextProject(id);
  const isLive = project.status === 'live';

  return (
    <>
      <header className={styles.header}>
        <nav className={`wrap ${styles.nav}`} aria-label="Case study">
          <Link href="/#work" className={styles.back}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M5 12l7 7M5 12l7-7" />
            </svg>
            All case studies
          </Link>
          <span className={`mono ${styles.position}`}>
            Case study {index + 1} of {projects.length} · {project.name}
          </span>
          {/* <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn btnPrimary btnSmall">
            Book 30 minutes
          </a> */}
        </nav>
      </header>

      <main>
        {/* Header */}
        <section className={`wrap ${styles.hero}`}>
          <div className={styles.heroTop}>
            <span className={`mono ${styles.kicker}`}>
              {project.tag.split(' · ')[0]} · {project.role} · {project.months} months
            </span>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>
                <span className={isLive ? 'liveDot' : styles.handedDot} aria-hidden="true" />
                {isLive ? 'Live at' : 'Handed over ·'} {toDisplayDomain(project.liveUrl)}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 4h6v6M20 4L10 14M19 14.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h3.5" />
                </svg>
              </a>
            )}
          </div>

          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <Image src={project.logo} alt={project.name} width={180} height={40} className={styles.logo} />
              <h1 className={styles.title}>{project.headline}</h1>
              <p className={styles.intro}>{project.intro}</p>
            </div>

            <dl className={`card ${styles.facts}`}>
              <div className={styles.fact}>
                <dt className="mono">Role</dt>
                <dd>
                  {project.role}
                  {project.roleNote ? ` (${project.roleNote})` : ''}
                </dd>
              </div>
              <div className={styles.fact}>
                <dt className="mono">Client</dt>
                <dd>{project.client}</dd>
              </div>
              <div className={styles.fact}>
                <dt className="mono">Team</dt>
                <dd>{project.team}</dd>
              </div>
              <div className={styles.fact}>
                <dt className="mono">Stack I managed</dt>
                <dd>{project.stack}</dd>
              </div>
              <div className={styles.fact}>
                <dt className="mono">Tools</dt>
                <dd>{project.tools}</dd>
              </div>
            </dl>
          </div>

          <ul className={styles.metricRow} aria-label="Headline results">
            {project.headerMetrics.map((m) => (
              <li key={m.label} className={styles.metric}>
                <b>{m.value}</b>
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Narrative + sidebar */}
        <section className={`wrap ${styles.body}`}>
          <div className={styles.narrative}>
            <article className={styles.block}>
              <span className={`mono ${styles.blockLabel}`}>The handover</span>
              <h2 className={styles.blockTitle}>{project.handoverTitle}</h2>
              {project.handover.map((p) => (
                <p key={p} className={styles.para}>
                  {p}
                </p>
              ))}
            </article>

            <article className={styles.block}>
              <span className={`mono ${styles.blockLabel}`}>What I changed</span>
              <h2 className={styles.blockTitle}>{project.stepsTitle}</h2>
              <p className={styles.para}>{project.stepsIntro}</p>
              <ol className={styles.steps}>
                {project.steps.map((step, i) => (
                  <li key={step.title} className={styles.step}>
                    <span className={`mono ${styles.stepIndex}`}>{i + 1}</span>
                    <div className={styles.stepBody}>
                      <strong className={styles.stepTitle}>{step.title}</strong>
                      <p className={styles.stepText}>{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>

            <article className={styles.block}>
              <span className={`mono ${styles.blockLabel}`}>What shipped</span>
              <h2 className={styles.blockTitle}>{project.shippedTitle}</h2>
              <p className={styles.para}>{project.shippedIntro}</p>
              <ul className={styles.outcomes}>
                {project.outcomes.map((m) => (
                  <li key={m.label} className={styles.metric}>
                    <b>{m.value}</b>
                    <span>{m.label}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <aside className={styles.sidebar}>
            <div className={`card ${styles.sideCard}`}>
              <span className={`mono ${styles.sideLabel}`}>Deliverables</span>
              <ul className={styles.deliverables}>
                {project.deliverables.map((d) => (
                  <li key={d}>
                    <span className={styles.check} aria-hidden="true">
                      ✓
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <a href={site.cspo.url} target="_blank" rel="noopener noreferrer" className={styles.cspo}>
              <Image src={site.cspo.badge} alt="" aria-hidden="true" width={36} height={36} />
              <span className={styles.cspoText}>
                <strong>Managed by a Certified Scrum Product Owner</strong>
                <span>{site.cspo.issuer} · verify →</span>
              </span>
            </a>
          </aside>
        </section>

        <Showcase project={project} />

        {/* Next + contact */}
        <section className={`wrap ${styles.close}`}>
          {next && (
            <Link href={`/case-studies/${next.id}`} className={`card ${styles.nextCard}`}>
              <span className="mono">Next case study</span>
              <span className={styles.nextBody}>
                <Image src={next.logo} alt="" aria-hidden="true" width={120} height={28} className={styles.nextLogo} />
                <h3 className={styles.nextTitle}>
                  {next.name}: {next.headline.replace(/\.$/, '').charAt(0).toLowerCase() + next.headline.replace(/\.$/, '').slice(1)}
                </h3>
              </span>
              <span className="textLink">
                {next.role} · {next.months} months →
              </span>
            </Link>
          )}
          <div className={styles.ctaCard}>
            <span className={`mono ${styles.ctaLabel}`}>Have a project like this one?</span>
            <h3 className={styles.ctaTitle}>Thirty minutes, free. You leave with a written next step.</h3>
            <div className={styles.ctaRow}>
              {/* <a href={site.calendly} target="_blank" rel="noopener noreferrer" className={`btn ${styles.ctaPrimary}`}>
                Book a call
              </a> */}
              <a href={`mailto:${site.email}`} className={`btn ${styles.ctaGhost}`}>
                Email me
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className={`wrap ${styles.footer}`}>
        <span className="mono">© {new Date().getFullYear()} {site.name}</span>
        <span className="mono">Dhaka, Bangladesh · GMT+6</span>
      </footer>
    </>
  );
}
