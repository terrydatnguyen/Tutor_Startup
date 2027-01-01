'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';

const flight = { duration: 850, easing: 'cubic-bezier(.5,.05,.2,1)' };
/** Safari can show the far side of a turned card in mirror writing, so each side is also hidden while it faces away. */
const appear: Keyframe[] = [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1, offset: 0.5 }, { opacity: 1 }];
const vanish: Keyframe[] = [{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0, offset: 0.5 }, { opacity: 0 }];

/**
 * A playing card. With a mouse it turns over to show the main facts; on touch screens its front carries them instead.
 * One click or tap sends it to the middle of the screen, turning and growing into the full record.
 */
export function TutorRecord({
  person, page, name, openLabel, closeLabel, front, back, corner, action, children,
}: {
  person: string;
  /** The person's own page: where the card leads when scripts are missing, and what opens in a new tab. */
  page: string;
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
  const face = useRef<HTMLDivElement>(null);
  const reverse = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  /** The sheet first, then its two sides. */
  const motion = useRef<Animation[]>([]);
  const [away, setAway] = useState(false);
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
    setAway(true);
    if (!animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    motion.current = [
      sheet.current!.animate([{ transform: atCard() }, { transform: 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateY(0deg)' }], flight),
      face.current!.animate(appear, flight),
      reverse.current!.animate(vanish, flight),
    ];
  }, [atCard]);

  const close = useCallback(() => {
    const panel = dialog.current;
    if (!panel?.open || 'closing' in panel.dataset) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return panel.close();
    const now = getComputedStyle(sheet.current!).transform;
    const midway = motion.current[0]?.playState === 'running';
    panel.dataset.closing = '';
    if (midway) {
      // Closed before it arrived: fly the same path back.
      motion.current.forEach((animation) => animation.reverse());
    } else {
      const back: KeyframeAnimationOptions = { ...flight, duration: 620, fill: 'forwards' };
      motion.current = [
        sheet.current!.animate([{ transform: now === 'none' ? 'translate3d(0, 0, 0) scale3d(1, 1, 1) rotateY(0deg)' : now }, { transform: atCard() }], back),
        face.current!.animate(vanish, back),
        reverse.current!.animate(appear, back),
      ];
    }
    motion.current[0].onfinish = () => panel.close();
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

  function showProfile(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    byKeyboard.current = event.detail === 0;
    window.history.replaceState(null, '', hash);
    open(true);
  }

  function landed() {
    motion.current.forEach((animation) => animation.cancel());
    motion.current = [];
    // A hidden link cannot take focus, so the card has to be back on the table first.
    flushSync(() => setAway(false));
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
        href={page}
        aria-label={`${openLabel}: ${name}`}
        aria-describedby={`stats-${person}`}
        aria-haspopup="dialog"
        data-away={away || undefined}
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
          <div ref={face} className="tutor-sheet-face">
            <div className="tutor-sheet-top">
              {corner}
              <button type="button" className="tutor-close" autoFocus onClick={close} aria-label={closeLabel}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
              </button>
            </div>
            <div ref={scroller} className="tutor-scroll" tabIndex={0} role="region" aria-labelledby={`profile-${person}`}>{children}</div>
            <div className="tutor-sheet-end">{action}</div>
          </div>
          <div ref={reverse} className="tutor-sheet-back" aria-hidden="true">{front}{back}</div>
        </div>
      </dialog>
    </li>
  );
}
