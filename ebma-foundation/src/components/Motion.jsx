import { useEffect } from 'react';

// Scroll reveal for blocks that have no animation of their own.
export default function Motion({ path }) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        seen.unobserve(e.target);
        e.target.animate(
          [{ opacity: 0, translate: '0 22px' }, { opacity: 1, translate: '0 0' }],
          { duration: 550, delay: i * 70, easing: 'ease-out', fill: 'backwards' },
        );
      });
    });
    document
      .querySelectorAll('main section h2:not([class*="reveal"]), .faq details, .fin-row, .kit, footer .container > *')
      .forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [path]);
  return null;
}
