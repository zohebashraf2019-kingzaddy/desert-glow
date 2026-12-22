'use client';
import { useRef, useState } from 'react';

const reels = [
  { name: 'day-with-susana', title: 'Spend a day with Susana' },
  { name: 'studio-visit', title: 'Come along to the studio' },
  { name: 'uv-lashes', title: 'UV lash extensions, up close' },
  { name: 'foam', title: 'Foam, faces and fresh lashes' },
];
export function Reels({ only }: { only?: string }) {
  const refs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [on, setOn] = useState('');
  const play = (name: string) => {
    Object.entries(refs.current).forEach(([k, v]) => k !== name && v?.pause());
    refs.current[name]?.play().catch(() => {});
  };
  return (
    <ul className={`reels ${only ? 'single' : ''}`}>
      {reels.filter((r) => !only || r.name === only).map((r) => (
        <li key={r.name}>
          <div className="reel">
            <video ref={(el) => { refs.current[r.name] = el; }} src={`/video/${r.name}.mp4`} poster={`/video/${r.name}.jpg`} preload="none" playsInline
              controls={on === r.name} onPlay={() => { setOn(r.name); play(r.name); }} aria-label={r.title} />
            {on !== r.name && (
              <button onClick={() => play(r.name)} aria-label={`Play: ${r.title}`}>
                <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M7 4l13 8-13 8z" /></svg>
              </button>
            )}
          </div>
          <p>{r.title}</p>
        </li>
      ))}
    </ul>
  );
}
