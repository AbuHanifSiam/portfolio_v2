import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects, getProject, getNextProject, toDisplayDomain } from '@/data/projects';
import { site } from '@/data/site';
import Showcase from './Showcase';
import Motion from '@/components/Motion/Motion';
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

  const next = getNextProject(id);
  const isLive = project.status === 'live';
  const { glance, contribution } = project;
  const hasOwnImages = contribution?.steps.some((step) => step.images);

  const sections = [
    { href: '#handover', label: 'Handover' },
    ...(contribution ? [{ href: '#contribution', label: 'Highlight' }] : []),
    { href: '#delivery', label: 'Delivery' },
    { href: '#results', label: 'Results' },
    ...(hasOwnImages ? [] : [{ href: '#screens', label: 'Screens' }]),
  ];

  return (
    <>
      <Motion />
      <header className={styles.header}>
        <div className={`wrap ${styles.nav}`}>
          <Link href="/#work" className={styles.back}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 12H5M5 12l7 7M5 12l7-7" />
            </svg>
            All case studies
          </Link>
          <nav className={styles.sections} aria-label="On this page" data-spy>
            {sections.map((s) => (
              <a key={s.href} href={s.href}>
                {s.label}
              </a>
            ))}
          </nav>
        </div>
        <span className={styles.progress} aria-hidden="true" />
      </header>

      <main>
        <section className={`wrap ${styles.hero}`}>
          <div className={styles.heroCopy}>
            <Image src={project.logo} alt={project.name} width={180} height={40} className={styles.logo} />
            <h1 className={styles.title}>{project.headline}</h1>
            <p className={styles.intro}>{project.intro}</p>
            <p className={styles.meta}>
              <strong>{project.role}</strong>
              <span>{project.period}</span>
              <span>Team of {project.teamCount}</span>
            </p>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.liveLink}>
                <span className={isLive ? 'liveDot' : styles.handedDot} aria-hidden="true" />
                {isLive ? 'Live at' : 'Handed over ·'} {toDisplayDomain(project.liveUrl)}
                <span className="srOnly">(opens in a new tab)</span>
              </a>
            )}
          </div>
          <ul className={`${styles.metricGrid} ${styles.rise}`} aria-label="Key results">
            {project.headerMetrics.map((m) => (
              <li key={m.label} className={styles.metric}>
                <b>{m.value}</b>
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {glance && (
          <section className={`wrap ${styles.glanceWrap}`} aria-label="At a glance" data-reveal>
            <dl className={styles.glance}>
              <div>
                <dt>The problem</dt>
                <dd>{glance.problem}</dd>
              </div>
              <div>
                <dt>What I did</dt>
                <dd>{glance.action}</dd>
              </div>
              <div>
                <dt>The result</dt>
                <dd>{glance.result}</dd>
              </div>
            </dl>
          </section>
        )}

        <section id="handover" className={`wrap ${styles.split}`} data-reveal>
          <h2 className={styles.blockTitle}>{project.handoverTitle}</h2>
          <div className={styles.content}>
            {project.handover.map((p) => (
              <p key={p} className={styles.para}>
                {p}
              </p>
            ))}
            <details className={styles.details}>
              <summary>Team, tools and deliverables</summary>
              <dl className={styles.facts}>
                <div>
                  <dt>Role</dt>
                  <dd>
                    {project.role}
                    {project.roleNote ? ` (${project.roleNote})` : ''}
                  </dd>
                </div>
                <div>
                  <dt>Client</dt>
                  <dd>{project.client}</dd>
                </div>
                <div>
                  <dt>Team</dt>
                  <dd>{project.team}</dd>
                </div>
                <div>
                  <dt>Stack</dt>
                  <dd>{project.stack}</dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>{project.tools}</dd>
                </div>
                <div>
                  <dt>Deliverables</dt>
                  <dd>
                    <ul>
                      {project.deliverables.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </details>
          </div>
        </section>

        {contribution && (
          <section id="contribution" className={styles.story} aria-labelledby="contribution-title">
            <div className={`wrap ${styles.storyInner}`} data-reveal>
              <div className={styles.storyHead}>
                <p className={styles.mine}>Highlight</p>
                <h2 id="contribution-title" className={styles.storyTitle}>
                  {contribution.title}
                </h2>
                <p className={styles.para}>{contribution.intro}</p>
              </div>
              <ol className={styles.timeline}>
                {contribution.steps.map((step, i) => (
                  <li key={step.title}>
                    <span className={styles.marker} aria-hidden="true">
                      {i + 1}
                    </span>
                    <div className={styles.timelineText}>
                      <h3 className={styles.timelineTitle}>{step.title}</h3>
                      <p className={styles.stepText}>{step.body}</p>
                    </div>
                    {step.images && (
                      <div className={styles.storyShots}>
                        {step.images.map((img) => (
                          <figure key={img.src} className={styles.browser}>
                            <a href={img.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full size: ${img.caption}`}>
                              <Image
                                src={img.src}
                                alt={`My design: ${img.caption}`}
                                width={1440}
                                height={900}
                                sizes="(max-width: 900px) 88vw, 520px"
                                className={styles.shot}
                              />
                            </a>
                            <figcaption className={styles.caption}>
                              <strong>My design, live.</strong> {img.caption}
                            </figcaption>
                          </figure>
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        <section id="delivery" className={`wrap ${styles.split}`} data-reveal>
          <div className={styles.splitHead}>
            <h2 className={styles.blockTitle}>{project.stepsTitle}</h2>
            <p className={styles.para}>{project.stepsIntro}</p>
          </div>
          <ol className={styles.steps}>
            {project.steps.map((step, i) => (
              <li key={step.title} className={styles.step}>
                <span className={styles.stepIndex} aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={styles.stepText}>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="results" className={styles.results}>
          <div className={`wrap ${styles.split}`} data-reveal>
            <h2 className={styles.blockTitle}>{project.shippedTitle}</h2>
            <p className={styles.para}>{project.shippedIntro}</p>
          </div>
        </section>

        {!hasOwnImages && <Showcase project={project} />}

        <section className={`wrap ${styles.close}`} data-reveal>
          {next && (
            <Link href={`/case-studies/${next.id}`} className={`card ${styles.nextCard}`}>
              <span className={styles.nextLabel}>Next case study</span>
              <h2 className={styles.nextTitle}>{next.name}</h2>
              <p className={styles.nextText}>{next.headline}</p>
            </Link>
          )}
          <div className={styles.ctaCard}>
            <h2 className={styles.ctaTitle}>Hiring a project or product manager?</h2>
            <p className={styles.ctaText}>I&apos;m open to PM roles, remote or in Dhaka.</p>
            <div className={styles.ctaRow}>
              <a href={`mailto:${site.email}`} className={`btn ${styles.ctaPrimary}`}>
                Email me
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={`btn ${styles.ctaGhost}`}>
                View LinkedIn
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
