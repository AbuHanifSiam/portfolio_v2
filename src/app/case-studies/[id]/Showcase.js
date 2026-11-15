'use client';

import { useState } from 'react';
import Image from 'next/image';
import { toDisplayDomain } from '@/data/projects';
import styles from './page.module.css';

export default function Showcase({ project }) {
  const hasWeb = project.websiteImages?.length > 0;
  const hasMobile = project.mobileImages?.length > 0;
  const [tab, setTab] = useState(hasWeb ? 'web' : 'mobile');

  if (!hasWeb && !hasMobile) return null;

  const domain = toDisplayDomain(project.liveUrl) || project.name.toLowerCase();

  return (
    <section className={styles.showcase} aria-labelledby="showcase-title">
      <div className={`wrap ${styles.showcaseInner}`}>
        <div className="sectionHead">
          <div className="eyebrowStack">
            <span className="mono">What it looks like</span>
            <h2 id="showcase-title">The product, as shipped.</h2>
          </div>
          {hasWeb && hasMobile && (
            <div className={styles.tabs} role="tablist" aria-label="Platform">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'web'}
                className={tab === 'web' ? styles.tabOn : styles.tab}
                onClick={() => setTab('web')}
              >
                Web storefront
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'mobile'}
                className={tab === 'mobile' ? styles.tabOn : styles.tab}
                onClick={() => setTab('mobile')}
              >
                Mobile apps
              </button>
            </div>
          )}
        </div>

        {tab === 'web' && hasWeb && (
          <div className={styles.browserGrid}>
            {project.websiteImages.map((img, i) => (
              <figure key={img.src} className={styles.browser}>
                <div className={styles.browserBar} aria-hidden="true">
                  <span className={styles.browserDot} />
                  <span className={styles.browserDot} />
                  <span className={styles.browserDot} />
                  <span className={styles.browserUrl}>{domain}</span>
                </div>
                <Image
                  src={img.src}
                  alt={`${project.name}: ${img.caption}`}
                  width={1440}
                  height={900}
                  sizes="(max-width: 900px) 90vw, 560px"
                  priority={i === 0}
                  className={styles.shot}
                />
                <figcaption className={styles.caption}>{img.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}

        {tab === 'mobile' && hasMobile && (
          <>
            <div className={styles.phoneGrid}>
              {project.mobileImages.map((img, i) => (
                <figure key={img.src} className={`${styles.phone} ${i % 2 === 1 ? styles.phoneOffset : ''}`}>
                  <Image
                    src={img.src}
                    alt={`${project.name} mobile: ${img.caption}`}
                    width={390}
                    height={844}
                    sizes="240px"
                    className={styles.phoneShot}
                  />
                  <figcaption className="srOnly">{img.caption}</figcaption>
                </figure>
              ))}
            </div>
            {project.mobileCaption && <p className={styles.mobileCaption}>{project.mobileCaption}</p>}
          </>
        )}
      </div>
    </section>
  );
}
