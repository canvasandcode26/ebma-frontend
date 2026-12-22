import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Animates a page's header elements on mount and reveals card/section elements
 * smoothly on scroll using GSAP ScrollTrigger.
 */
export function usePageAnimations(scopeRef, options = {}) {
  const {
    headerSelector = '.page-header .kicker, .page-header h1, .page-header p',
    revealSelector = '.gsap-reveal',
    batchSelector = null,
    headerDelay = 0.04,
  } = options;

  useEffect(() => {
    const scope = scopeRef?.current;
    if (!scope || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Animate page header items on mount
      if (headerSelector) {
        const headerItems = scope.querySelectorAll(headerSelector);
        if (headerItems.length) {
          gsap.fromTo(
            headerItems,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.58,
              delay: headerDelay,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        }
      }

      // Per-element ScrollTrigger fade-up for individual sections / blocks
      if (revealSelector) {
        const items = gsap.utils.toArray(revealSelector, scope);
        items.forEach((item) => {
          gsap.fromTo(
            item,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.62,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });
      }

      // Optional batched card stagger reveals
      if (batchSelector) {
        const targets = gsap.utils.toArray(batchSelector, scope);
        if (targets.length) {
          gsap.set(targets, { opacity: 0, y: 24 });
          ScrollTrigger.batch(targets, {
            start: 'top 92%',
            once: true,
            onEnter: (batch) => {
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.58,
                stagger: 0.09,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              });
            },
          });
        }
      }
    }, scopeRef);

    return () => ctx.revert();
  }, [scopeRef, headerSelector, revealSelector, batchSelector, headerDelay]);
}

/**
 * Triggers a crisp fade-in + gentle slide animation on matching children
 * whenever a reactive dependency (e.g., active tab or filter) changes.
 */
export function useStaggerOnChange(scopeRef, selector, dep) {
  useEffect(() => {
    const scope = scopeRef?.current;
    if (!scope || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const items = scope.querySelectorAll(selector);
      if (!items.length) return;
      gsap.fromTo(
        items,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, scopeRef);

    return () => ctx.revert();
  }, [scopeRef, selector, dep]);
}
