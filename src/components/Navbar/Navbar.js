'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { site } from '@/data/site';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={styles.header}>
      <nav className={`wrap ${styles.nav}`} aria-label="Main">
        <Link href="/" className={styles.logo} aria-label="Siam, home">
          Siam<span className={styles.logoDot}>.</span>
        </Link>

        <ul className={styles.links} data-spy>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.link}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          {/* <a href={site.calendly} target="_blank" rel="noopener noreferrer" className="btn btnPrimary btnSmall">
            Book 30 minutes
          </a> */}
          <button
            type="button"
            className={`${styles.burger} ${open ? styles.burgerOpen : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span />
            <span />
          </button>
        </div>
      </nav>
      <span className={styles.progress} aria-hidden="true" />

      <div id="mobile-menu" className={`${styles.mobile} ${open ? styles.mobileOpen : ''}`} aria-hidden={!open}>
        <ul className={styles.mobileList}>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.mobileLink} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                {link.label}
              </a>
            </li>
          ))}
          {/* <li>
            <a
              href={site.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btnPrimary"
              style={{ width: '100%' }}
              tabIndex={open ? 0 : -1}
            >
              Book 30 minutes
            </a>
          </li> */}
        </ul>
      </div>
    </header>
  );
}
