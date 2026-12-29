'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';

const flight = { duration: 850, easing: 'cubic-bezier(.5,.05,.2,1)' };

/** A playing card: it turns over to show three facts, then flies to the middle of the screen, turning and growing into the full record. */
export function TutorRecord({
  person, name, openLabel, closeLabel, front, back, corner, action, children,
}: {
  person: string;
  name: string;
  openLabel: string;
  closeLabel: string;
  front: ReactNode;
  back: ReactNode;
  corner: ReactNode;
  action: ReactNode;
  children: ReactNode;
}) {
  const card = useRef<HTMLAnchorElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const reverse = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const motion = useRef<Animation>(null);
  /** Turned by a tap, or held on its back while the record is open, so that the flight starts and lands on the same face. */
  const [turned, setTurned] = useState(false);
  const [away, setAway] = useState(false);
  const pointer = useRef('');
  const byKeyboard = useRef(false);
  const hash = `#${person}`;

  /** The sheet, moved and shrunk onto the small card with its back up. */
  const atCard = useCallback(() => {
    const from = card.current!.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = sheet.current!;
    const x = from.left + from.width / 2 - window.innerWidth / 2;
    const y = from.top + from.height / 2 - window.innerHeight / 2;
    const scaleX = from.width / width;
    const scaleY = from.height / height;
    // The back keeps the layout of the small card and is only enlarged, so nothing reflows in flight.
    Object.assign(reverse.current!.style, {
      width: `${from.width}px`, height: `${from.height}px`, transform: `rotateY(180deg) scale(${1 / scaleX}, ${1 / scaleY})`,
    });
    return `translate3d(${x}px, ${y}px, 0) scale3d(${scaleX}, ${scaleY}, ${scaleX}) rotateY(-180deg)`;
  }, []);

  const open = useCallback((animate: boolean) => {
    const panel = dialog.current;
    if (!panel || panel.open) return;
    delete panel.dataset.closing;
    panel.showModal();
    scroller.current!.scrollTop = 0;
    setTurned(true);
    setAway(true);
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    motion.current = sheet.current!.animate(
      [{ transform: atCard() }, { transform: 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateY(0deg)' }],
      flight,
    );
  }, [atCard]);

  const close = useCallback(() => {
    const panel = dialog.current;
    if (!panel?.open || 'closing' in panel.dataset) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return panel.close();
    const now = getComputedStyle(sheet.current!).transform;
    const midway = motion.current?.playState === 'running';
    panel.dataset.closing = '';
    if (midway) {
      // Closed before it arrived: fly the same path back.
      motion.current!.reverse();
    } else {
      motion.current = sheet.current!.animate(
        [{ transform: now === 'none' ? 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateY(0deg)' : now }, { transform: atCard() }],
        { ...flight, duration: 620, fill: 'forwards' },
      );
    }
    motion.current!.onfinish = () => panel.close();
  }, [atCard]);

  useEffect(() => {
    function syncHash() {
      if (window.location.hash === hash) open(false);
      else dialog.current?.close();
    }
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, [hash, open]);

  // A card turned by a tap turns back when something else is tapped.
  useEffect(() => {
    if (!turned || away) return;
    function turnBack(event: PointerEvent) {
      if (!card.current?.contains(event.target as Node)) setTurned(false);
    }
    document.addEventListener('pointerdown', turnBack);
    return () => document.removeEventListener('pointerdown', turnBack);
  }, [turned, away]);

  function showProfile(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    byKeyboard.current = event.detail === 0;
    const tapped = pointer.current === 'touch';
    pointer.current = '';
    // Without hover, the first tap turns the card and the second opens it.
    if (tapped && !turned) return setTurned(true);
    window.history.replaceState(null, '', hash);
    open(true);
  }

  function landed() {
    motion.current?.cancel();
    motion.current = null;
    // A hidden link cannot take focus, so the card has to be back on the table first.
    flushSync(() => { setAway(false); setTurned(false); });
    card.current?.focus({ preventScroll: true, focusVisible: byKeyboard.current } as FocusOptions);
    if (window.location.hash === hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  return (
    <li className={`who-${person}`}>
      <a
        ref={card}
        id={person}
        className="tutor-card"
        href={hash}
        aria-label={`${openLabel}: ${name}`}
        aria-describedby={`stats-${person}`}
        aria-haspopup="dialog"
        data-turned={turned || undefined}
        data-away={away || undefined}
        onPointerDown={(event) => { pointer.current = event.pointerType; }}
        onClick={showProfile}
      >
        <div className="tutor-turn">
          <div className="tutor-face">{front}</div>
          <div className="tutor-face tutor-reverse" id={`stats-${person}`}>{back}</div>
        </div>
      </a>
      <dialog
        ref={dialog}
        className="tutor-table"
        aria-labelledby={`profile-${person}`}
        onClose={landed}
        onCancel={(event) => { event.preventDefault(); close(); }}
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        <div ref={sheet} className="tutor-sheet">
          <div className="tutor-sheet-face">
            <div className="tutor-sheet-top">
              {corner}
              <button type="button" className="tutor-close" autoFocus onClick={close} aria-label={closeLabel}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
              </button>
            </div>
            <div ref={scroller} className="tutor-scroll" tabIndex={0} role="region" aria-labelledby={`profile-${person}`}>{children}</div>
            <div className="tutor-sheet-end">{action}{corner}</div>
          </div>
          <div ref={reverse} className="tutor-sheet-back" aria-hidden="true">{back}</div>
        </div>
      </dialog>
    </li>
  );
}
