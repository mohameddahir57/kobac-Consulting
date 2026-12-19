import { useEffect, useRef, useState } from 'react';

export default function StatCard({ value, suffix = '', label }) {
  const [shown, setShown] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame;
    const animate = () => {
      if (reduceMotion) { setShown(value); return; }
      const duration = 900;
      const started = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - started) / duration, 1);
        setShown(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { animate(); observer.disconnect(); }
    }, { threshold: .35 });
    if (node) observer.observe(node);
    return () => { observer.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, [value]);

  return (
    <div className="stat-card" ref={ref}>
      <strong>{shown}{suffix}</strong>
      <span>{label}</span>
    </div>
  );
}
