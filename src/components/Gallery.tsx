'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { photos } from '@/data/photos';

const kinds = ['All', 'Lashes', 'Brows', 'Skin'] as const;
export function Gallery({ limit }: { limit?: number }) {
  const [kind, setKind] = useState<(typeof kinds)[number]>('All');
  const [at, setAt] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = photos.filter((p) => kind === 'All' || p.type === kind).slice(0, limit);
  useEffect(() => {
    if (at !== null && !dialog.current?.open) dialog.current?.showModal();
    if (at === null) dialog.current?.close();
  }, [at]);
  const move = (n: number) => setAt((i) => (i === null ? i : (i + n + list.length) % list.length));
  const now = at === null ? null : list[at];
  return (
    <>
      {!limit && (
        <div className="tabs" role="group" aria-label="Filter photos">
          {kinds.map((k) => <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>)}
        </div>
      )}
      <ul className={`photos ${limit ? 'strip' : ''}`}>
        {list.map((p, i) => (
          <li key={p.src.src}>
            <button onClick={() => setAt(i)} aria-label={`Enlarge photo: ${p.alt}`}>
              <Image src={p.src} alt={p.alt} placeholder="blur" sizes="(max-width: 700px) 50vw, 33vw" />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} className="lightbox" aria-label="Photo viewer" onClose={() => setAt(null)}
        onClick={(e) => e.target === e.currentTarget && setAt(null)}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); }}>
        {now && (
          <>
            <Image src={now.src} alt={now.alt} sizes="100vw" />
            <div className="lightbox-bar">
              <button onClick={() => move(-1)}>Previous</button>
              <span>{at! + 1} of {list.length}</span>
              <button onClick={() => move(1)}>Next</button>
              <button onClick={() => setAt(null)}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
