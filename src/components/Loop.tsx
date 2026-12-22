'use client';
import { useEffect, useRef, useState } from 'react';

/** Silent looping clip. Plays only while on screen, can be paused, and stays still for reduced motion. */
export function Loop({ name, label, className = '' }: { name: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(true);
  const stopped = useRef(false);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    stopped.current = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped.current) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const toggle = () => {
    const v = ref.current!;
    stopped.current = !v.paused;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };
  return (
    <div className={`loop ${className}`}>
      <video ref={ref} src={`/video/${name}.mp4`} poster={`/video/${name}.jpg`} muted loop playsInline preload="metadata" aria-label={label}
        onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
      <button className="loop-btn" onClick={toggle} aria-label={paused ? 'Play video' : 'Pause video'}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">{paused ? <path d="M7 4l13 8-13 8z" /> : <path d="M6 4h4v16H6zM14 4h4v16h-4z" />}</svg>
      </button>
    </div>
  );
}
