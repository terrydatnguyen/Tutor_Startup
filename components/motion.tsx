'use client';

import { useState } from 'react';

/** Stops and restarts every moving drawing on the page. */
export function MotionToggle({ pause, play }: { pause: string; play: string }) {
  const [still, setStill] = useState(false);
  return (
    <button
      type="button" className="motion" aria-label={still ? play : pause}
      onClick={() => { document.documentElement.toggleAttribute('data-still', !still); setStill(!still); }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={still ? 'M8 5l11 7-11 7z' : 'M7 5h3v14H7zM14 5h3v14h-3z'} /></svg>
    </button>
  );
}
