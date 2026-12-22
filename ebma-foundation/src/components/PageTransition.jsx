import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const scrollToTopInstant = () => {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  } catch {
    window.scrollTo(0, 0);
  }
};

export default function PageTransition({ children }) {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [showPreloader, setShowPreloader] = useState(
    () => !prefersReducedMotion(),
  );

  const pageWrapRef = useRef(null);
  const progressBarRef = useRef(null);
  const preloaderRef = useRef(null);
  const preloaderInnerRef = useRef(null);
  const preloaderBarRef = useRef(null);
  const hasMountedRef = useRef(false);
  const pendingFadeInRef = useRef(false);
  const exitTweenRef = useRef(null);

  // Initial page load / reload fade-in & preloader fade-out
  useEffect(() => {
    const el = pageWrapRef.current;
    if (prefersReducedMotion()) {
      setShowPreloader(false);
      if (el)
        gsap.set(el, { opacity: 1, y: 0, clearProps: "transform,opacity" });
      return;
    }

    const preloaderEl = preloaderRef.current;
    const innerEl = preloaderInnerRef.current;
    const barEl = preloaderBarRef.current;

    const tl = gsap.timeline({
      onComplete: () => {
        setShowPreloader(false);
        ScrollTrigger.refresh();
      },
    });

    if (el) {
      gsap.set(el, { opacity: 0, y: 18 });
    }

    if (preloaderEl && innerEl && barEl) {
      tl.fromTo(
        innerEl,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.34, ease: "power3.out" },
      )
        .fromTo(
          barEl,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.42,
            ease: "power2.inOut",
            transformOrigin: "left center",
          },
          "-=0.14",
        )
        .to(innerEl, {
          opacity: 0,
          y: -10,
          duration: 0.24,
          ease: "power2.in",
        })
        .to(
          preloaderEl,
          {
            opacity: 0,
            duration: 0.38,
            ease: "power2.inOut",
            onStart: () => {
              preloaderEl.style.pointerEvents = "none";
            },
          },
          "-=0.1",
        );
    }

    if (el) {
      tl.to(
        el,
        {
          opacity: 1,
          y: 0,
          duration: 0.52,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        preloaderEl ? "-=0.28" : 0,
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  // Route change: fade OUT current page, swap route, then fade IN new page
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    // If only query string or hash changed (or user clicked back to current route mid-exit), restore visibility smoothly
    if (location.pathname === displayLocation.pathname) {
      if (
        location.search !== displayLocation.search ||
        location.hash !== displayLocation.hash
      ) {
        setDisplayLocation(location);
      }
      if (pendingFadeInRef.current && pageWrapRef.current) {
        pendingFadeInRef.current = false;
        gsap.to(pageWrapRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: "power2.out",
          clearProps: "transform,opacity",
        });
        if (progressBarRef.current) {
          gsap.to(progressBarRef.current, { opacity: 0, duration: 0.2 });
        }
      }
      return;
    }

    const el = pageWrapRef.current;
    const bar = progressBarRef.current;

    if (exitTweenRef.current) {
      exitTweenRef.current.kill();
      exitTweenRef.current = null;
    }

    if (prefersReducedMotion() || !el) {
      scrollToTopInstant();
      setDisplayLocation(location);
      return;
    }

    pendingFadeInRef.current = true;

    const tl = gsap.timeline({
      onComplete: () => {
        scrollToTopInstant();
        setDisplayLocation(location);
      },
    });

    if (bar) {
      gsap.killTweensOf(bar);
      tl.fromTo(
        bar,
        { scaleX: 0, opacity: 1 },
        {
          scaleX: 0.65,
          duration: 0.24,
          ease: "power2.out",
          transformOrigin: "left center",
        },
        0,
      );
    }

    tl.to(
      el,
      {
        opacity: 0,
        y: -14,
        duration: 0.26,
        ease: "power2.in",
      },
      0,
    );

    exitTweenRef.current = tl;

    return () => {
      if (exitTweenRef.current) {
        exitTweenRef.current.kill();
        exitTweenRef.current = null;
      }
    };
  }, [
    location,
    displayLocation.pathname,
    displayLocation.search,
    displayLocation.hash,
  ]);

  // After route swap, fade IN the newly rendered page
  useLayoutEffect(() => {
    if (!pendingFadeInRef.current) return;
    pendingFadeInRef.current = false;

    const el = pageWrapRef.current;
    const bar = progressBarRef.current;
    if (!el) return;

    const tl = gsap.timeline({
      onComplete: () => {
        ScrollTrigger.refresh();
      },
    });

    if (bar) {
      gsap.killTweensOf(bar);
      tl.to(
        bar,
        {
          scaleX: 1,
          duration: 0.22,
          ease: "power2.out",
          transformOrigin: "left center",
        },
        0,
      ).to(
        bar,
        {
          opacity: 0,
          duration: 0.24,
          ease: "power1.out",
        },
        0.18,
      );
    }

    gsap.killTweensOf(el);
    tl.fromTo(
      el,
      { opacity: 0, y: 18 },
      {
        opacity: 1,
        y: 0,
        duration: 0.46,
        ease: "power3.out",
        clearProps: "transform,opacity",
      },
      0.02,
    );

    return () => {
      tl.kill();
    };
  }, [displayLocation.pathname]);

  return (
    <>
      {/* Slim top transition bar shown during route redirections */}
      <div
        ref={progressBarRef}
        className="route-progress-bar"
        aria-hidden="true"
      />

      {/* Branded reload fade-in / fade-out curtain */}
      {showPreloader && (
        <div ref={preloaderRef} className="page-preloader" aria-hidden="true">
          <div ref={preloaderInnerRef} className="page-preloader-inner">
            <span className="page-preloader-dot" />
            <div className="page-preloader-title">EBMA Foundation</div>
            <div className="page-preloader-sub">
              Cleft Care &amp; Cleft Education
            </div>
            <div className="page-preloader-track">
              <div ref={preloaderBarRef} className="page-preloader-bar" />
            </div>
          </div>
        </div>
      )}

      {/* Animated route wrapper */}
      <div
        ref={pageWrapRef}
        className="page-transition-wrap"
        style={{ position: "relative", willChange: "transform, opacity" }}
      >
        {typeof children === "function" ? children(displayLocation) : children}
      </div>
    </>
  );
}
