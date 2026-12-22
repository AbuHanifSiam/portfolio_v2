'use client';

import { useEffect } from 'react';

/* Scroll reveal, reading progress and active-section nav for the case study page.
   Without JavaScript, or with reduced motion, everything stays visible and static. */
export default function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Reveal sections as they enter the viewport.
    const items = document.querySelectorAll('[data-reveal]');
    let revealer;
    if (!reduce && 'IntersectionObserver' in window) {
      root.dataset.motion = 'on';
      revealer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.dataset.reveal = 'in';
              revealer.unobserve(e.target);
            }
          });
        },
        { rootMargin: '0px 0px -12% 0px' }
      );
      items.forEach((el) => {
        // Anything already on screen shows at once.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.88) el.dataset.reveal = 'in';
        else revealer.observe(el);
      });
    }

    // Highlight the nav link for the section being read.
    const links = [...document.querySelectorAll('[data-spy] a')];
    const targets = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          links.forEach((a) => {
            if (a.getAttribute('href') === `#${e.target.id}`) a.setAttribute('aria-current', 'true');
            else a.removeAttribute('aria-current');
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    targets.forEach((t) => spy.observe(t));

    // Reading progress, written to one CSS variable.
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = root.scrollHeight - window.innerHeight;
        root.style.setProperty('--read', max > 0 ? String(window.scrollY / max) : '0');
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      revealer?.disconnect();
      spy.disconnect();
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      delete root.dataset.motion;
      root.style.removeProperty('--read');
    };
  }, []);

  return null;
}
