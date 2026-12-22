import React, { useEffect, useRef, useState } from 'react';

export default function CountUp({ value, plain = false }) {
  const ref = useRef(null);
  const target = Number(value.replace(/\D/g, ''));
  const suffix = value.replace(/[\d,]/g, '');
  const [n, setN] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? target : 0));

  useEffect(() => {
    let frame;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      let start;
      const tick = (t) => {
        start ??= t;
        const p = Math.min((t - start) / 1800, 1);
        setN(Math.round(target * (1 - (1 - p) ** 3)));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    seen.observe(ref.current);
    return () => { seen.disconnect(); cancelAnimationFrame(frame); };
  }, [target]);

  return <span ref={ref} aria-label={value}>{plain ? n : n.toLocaleString('en-IN')}{suffix}</span>;
}
