// The drawings: Saigon from dawn to night, a highland school, a stage, and the two paper planes that stand for the two founders.
// Colours come from CSS variables, so one city can be drawn at any hour (see "Hours" in site.css).
import { useId, type ReactNode } from 'react';
import type { PersonKey } from '@/content/facts';

/** A paper plane pointing right along the x axis, about 240 wide, with its nose at 0,0. Đạt's is squared notebook paper, Nguyên's is yellow. */
export function Plane({ who }: { who: PersonKey }) {
  const id = useId();
  return (
    <g className={`plane plane-${who}`}>
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-4) skewX(-28)">
          <path d="M0 0H16M0 0V16" fill="none" stroke="var(--plane-rule)" strokeWidth="1.6" />
        </pattern>
      </defs>
      <g transform="rotate(27) translate(-232 -10)">
        <path d="M232 10 78 104l10 44z" fill="var(--plane-deep)" />
        <path d="M232 10 88 148l27-33z" fill="var(--plane-fold)" />
        <path d="M232 10 6 82l72 22z" fill="var(--plane-light)" />
        <path d="M232 10 6 82l72 22z" fill={`url(#${id})`} />
        <path d="M232 10 112 113l70 27z" fill="var(--plane-mid)" />
        <path d="M232 10 112 113l70 27z" fill={`url(#${id})`} />
        <path d="M232 10 6 82" fill="none" stroke="var(--plane-edge)" strokeWidth="2" />
      </g>
    </g>
  );
}

/**
 * One plane flying its own trail; the trail ends at its nose. Each flight is a separate layer over a drawing,
 * so that moving it never makes the browser paint the drawing again. The same goes for the clouds, water and boat.
 */
function Flight({ who, trail, size, id, view, fill }: { who: PersonKey; trail: string; size: number; id: string; view: string; fill?: boolean }) {
  return (
    <svg className={`flight flight-${who}`} viewBox={view} preserveAspectRatio={fill ? 'xMidYMid slice' : undefined} aria-hidden="true">
      <mask id={`${id}-${who}`} maskUnits="userSpaceOnUse" x="-430" y="20" width="1900" height="700">
        <path className="trail-reveal" d={trail} pathLength={1} fill="none" stroke="#fff" strokeWidth="14" />
      </mask>
      <g mask={`url(#${id}-${who})`}><path className="trail" d={trail} /></g>
      <g className="flyer" style={{ offsetPath: `path("${trail}")` }}><g transform={`scale(${size})`}><Plane who={who} /></g></g>
    </svg>
  );
}

const cloudShapes = [
  'M20 120c-24-2-26-34 2-38 0-26 34-36 50-18 10-34 62-42 80-8 22-14 52 0 50 26 32-4 40 36 8 38z',
  'M14 92c-20-2-20-28 4-30 4-22 34-26 44-8 14-24 52-20 58 6 24-8 40 28 14 32z',
  'M18 104c-22 0-26-30 0-34-4-28 36-40 50-16 20-30 70-22 74 12 18-16 48-4 44 18 30-2 34 20 12 20z',
];
/** A strip of clouds, drawn twice so that it can drift without a seam. */
export function Clouds({ row }: { row: 'far' | 'near' }) {
  const spots = row === 'far'
    ? [[60, 150, 0.8, 1], [380, 60, 0.6, 0], [700, 190, 0.7, 2], [1010, 90, 0.55, 1], [1290, 170, 0.8, 0]]
    : [[180, 210, 1.35, 2], [760, 170, 1.1, 0], [1230, 250, 1.5, 1]];
  return (
    <div className={`clouds clouds-${row}`} aria-hidden="true">
      {[0, 1].map((copy) => (
        <svg key={copy} viewBox="0 0 1600 420">
          {spots.map(([x, y, scale, shape]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${scale})`}>
              <path d={cloudShapes[shape]} fill="var(--cloud)" />
              <path d={cloudShapes[shape]} fill="var(--cloud-shade)" transform="translate(9 50) scale(.92 .58)" />
            </g>
          ))}
        </svg>
      ))}
    </div>
  );
}

const water = 440;
const pick = (seed: number, from: number, to: number) => from + ((seed * 7919 + 131) % 97) * (to - from) / 97;
const block = (x: number, width: number, height: number) => `M${x} ${water}V${(water - height).toFixed(0)}h${width}V${water}z`;
const farRow = Array.from({ length: 46 }, (_, i) => ({ x: i * 36 - 12, width: Math.round(pick(i + 3, 22, 40)), height: pick(i + 5, 46, 128) }));
const midRow = Array.from({ length: 27 }, (_, i) => ({ x: i * 61 - 10, width: Math.round(pick(i + 11, 36, 56)), height: pick(i + 2, 44, 150) }))
  .filter(({ x }) => (x < 490 || x > 615) && (x < 660 || x > 960) && (x < 1030 || x > 1190));
/** Tree tops along the river: circles of different sizes, some spots left open. */
const canopy = (seed: number) => Array.from({ length: 74 }, (_, i) => {
  const r = Math.round(pick(i * 3 + seed, 7, 17));
  return i % 9 === (seed ? 4 : 7) ? '' : `M${i * 22 + (seed % 13) - r} ${water - 3 - Math.round(r * 0.55)}a${r} ${r} 0 1 1 ${2 * r} 0a${r} ${r} 0 1 1 ${-2 * r} 0`;
}).join('');
/** Light on the water: under the sun, under the tower, and scattered. */
const glitter = [
  ...Array.from({ length: 15 }, (_, i) => ({ half: pick(i + 4, 14, 34 + i * 7), middle: 880 + (i % 3 - 1) * 9, y: 6 + i * 10, fill: 'var(--sun)', opacity: 0.85 - i * 0.045 })),
  ...Array.from({ length: 11 }, (_, i) => ({ half: pick(i + 9, 26, 70), middle: 1110, y: 9 + i * 11, fill: 'var(--reflection)', opacity: 0.6 - i * 0.045 })),
  ...Array.from({ length: 26 }, (_, i) => ({ half: pick(i + 6, 13, 46), middle: (i * 389) % 1580, y: 14 + ((i * 47) % 138), fill: 'var(--ripple)', opacity: 1 })),
].map(({ half, middle, y, fill, opacity }) => ({ x: Math.round(middle - half), width: Math.round(half * 2), y, fill, opacity: opacity.toFixed(2) }));
/** Half of Landmark 81: each bundle of the tower stops a little lower than the one inside it. */
const tubes = [[0, 366], [13, 344], [26, 306], [39, 262], [52, 208], [65, 150], [78, 92]];

export function City({ id, children }: { id: string; children?: ReactNode }) {
  return (
    <div className="city" aria-hidden="true">
    <svg viewBox="0 0 1600 600">
      <defs>
        <linearGradient id={`${id}-water`} x2="0" y2="1"><stop stopColor="var(--water-1)" /><stop offset="1" stopColor="var(--water-2)" /></linearGradient>
        <linearGradient id={`${id}-tower`}><stop stopColor="var(--tower-1)" /><stop offset="1" stopColor="var(--tower-2)" /></linearGradient>
        <linearGradient id={`${id}-far`} x2="0" y2="1"><stop stopColor="var(--far-1)" /><stop offset="1" stopColor="var(--far-2)" /></linearGradient>
        <linearGradient id={`${id}-mid`} x2="0" y2="1"><stop stopColor="var(--mid-1)" /><stop offset="1" stopColor="var(--mid-2)" /></linearGradient>
        <radialGradient id={`${id}-glow`}><stop stopColor="var(--glow)" stopOpacity=".95" /><stop offset=".35" stopColor="var(--glow)" stopOpacity=".4" /><stop offset="1" stopColor="var(--glow)" stopOpacity="0" /></radialGradient>
        <pattern id={`${id}-lit`} width="22" height="26" patternUnits="userSpaceOnUse">
          <path d="M4 5h3v5H4zM15 5h3v5h-3zM4 18h3v5H4z" fill="var(--lit)" />
        </pattern>
        <pattern id={`${id}-floors`} width="13" height="7" patternUnits="userSpaceOnUse"><path d="M2 2h9v2.400H2z" fill="var(--lit)" /></pattern>
        <clipPath id={`${id}-above`}><path d={`M-400-600h2400V${water}H-400z`} /></clipPath>
      </defs>

      <g className="stars" fill="#fff">
        {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 577) % 1600} cy={-380 + ((i * 211) % 560)} r={i % 7 ? 1.3 : 2.2} opacity={(0.35 + (i % 5) * 0.13).toFixed(2)} />)}
      </g>
      <g clipPath={`url(#${id}-above)`}>
        <circle cx="880" cy="405" r="560" fill={`url(#${id}-glow)`} />
        <circle className="sun" cx="880" cy="372" r="58" fill="var(--sun)" />
      </g>
      <path d={farRow.map((b) => block(b.x, b.width, b.height)).join('')} fill={`url(#${id}-far)`} />

      <g>
        <path d={midRow.map((b) => block(b.x, b.width, b.height)).join('')} fill={`url(#${id}-mid)`} />
        <path d={midRow.map((b) => block(b.x < 880 ? b.x + b.width - 7 : b.x, 7, b.height)).join('')} fill="var(--rim)" />
        <path d={midRow.map((b) => block(b.x + 9, b.width - 18, b.height - 10)).join('')} fill={`url(#${id}-lit)`} />
      </g>

      {/* Bitexco tower with its helipad */}
      <g transform="translate(56 0)">
        <path d={`M470 ${water}c-4-90 6-196 46-262 14 34 30 140 30 262z`} fill={`url(#${id}-mid)`} />
        <path d={`M516 178c14 34 30 140 30 262h-12c2-120-6-206-18-262z`} fill="var(--rim)" />
        <path d="M526 262h44c8 0 8 9 0 9h-42z" fill="var(--mid-2)" />
        <path d={`M482 ${water}c0-80 6-150 28-216 8 60 14 130 14 216z`} fill={`url(#${id}-lit)`} />
      </g>

      {/* Ba Son bridge */}
      <g fill="none" stroke="var(--bridge)">
        <path d="M640 436C740 414 880 412 990 436" strokeWidth="6" />
        <path d="M770 440C772 380 790 316 834 268" strokeWidth="9" strokeLinecap="round" />
        <path d={Array.from({ length: 11 }, (_, i) => `M${(832 - i * 4.6).toFixed(1)} ${(272 + i * 9.5).toFixed(1)}L${(978 - i * 15).toFixed(1)} ${(433 - Math.min(i, 5) * 2.4).toFixed(1)}`).join('')} strokeWidth="1.3" />
        <path d={Array.from({ length: 5 }, (_, i) => `M${(826 - i * 6).toFixed(1)} ${(280 + i * 12).toFixed(1)}L${656 + i * 17} ${434 - i * 2}`).join('')} strokeWidth="1.3" />
      </g>

      {/* Landmark 81 */}
      <g transform={`translate(1110 ${water}) scale(.86)`}>
        {[...tubes].reverse().map(([offset, height]) => (
          <g key={offset}>
            <path d={`M${-offset - 13} 0v${-height}h13v${height}z`} fill="var(--tower-1)" />
            <path d={`M${offset} 0v${-height}h13v${height}z`} fill="var(--tower-2)" />
            <path d={`M${-offset - 13} 0v${-height}h2.500v${height}zM${offset} 0v${-height}h2.500v${height}z`} fill="var(--tower-line)" />
          </g>
        ))}
        <path d="M-91 0v-90h182v90z M-65 0v-206h130v206z M-39 0v-304h78v304z M-13 0v-364h26v364z" fill={`url(#${id}-floors)`} fillRule="nonzero" />
        <path d="M-7-364v-26h14v26zM-1.500-390v-32h3v32z" fill="var(--tower-1)" />
        <circle cx="0" cy="-424" r="3.500" fill="var(--beacon)" />
      </g>

      <path d={canopy(0)} fill="var(--trees-back)" />
      <path d={canopy(31)} fill="var(--trees)" />
      <path d={`M0 ${water - 5}h1600v6H0z`} fill="var(--bank)" />

      <path d={`M0 ${water}h1600v160H0z`} fill={`url(#${id}-water)`} />
    </svg>
    {[0, 1, 2].map((phase) => <svg key={phase} className="glitter" viewBox="0 0 1600 160">{glitter.map((rect, i) => i % 3 === phase && <rect key={i} {...rect} height="3" rx="1.5" />)}</svg>)}
    <svg className="boat" viewBox="0 0 1600 60">
      <path d="M0 26h96l-12 17H12z" fill="var(--boat)" /><path d="M20 25V10h50l8 15z" fill="var(--boat-top)" /><path d="M26 14h9v7h-9zM40 14h9v7h-9zM54 14h9v7h-9z" fill="var(--lit)" />
    </svg>
    {children}
    </div>
  );
}

const trails = {
  /** The opening on a wide screen: one plane on each side of the headline. */
  wide: ['M-60 255C30 225 110 255 116 327C120 395 24 401 34 335C46 255 140 425 318 311', 'M-60 500C260 570 540 500 760 415C900 360 1010 330 1120 330C1240 330 1290 440 1200 462C1100 482 1070 360 1180 280C1260 222 1330 150 1396 60'],
  /** The opening on a phone: both planes between the headline and the city. */
  tall: ['M1000 610C860 660 640 640 590 540C548 452 660 400 700 470C738 540 600 580 560 500C528 430 640 380 780 316', 'M-420 640C-160 690 120 650 240 520C330 420 250 330 190 390C130 456 260 510 350 420C440 330 520 220 690 128'],
  /** Side by side, at the top of the inner pages and at the end. */
  pair: ['M-300 690C-60 700 180 560 340 520S600 470 770 316', 'M-420 640C-160 650 80 500 240 460S500 350 660 170'],
};
export function Planes({ id, layout = 'pair' }: { id: string; layout?: keyof typeof trails }) {
  const [nguyen, dat] = trails[layout];
  const view = layout === 'wide' ? '0 0 1440 640' : '0 0 900 700';
  return (
    <div className={`planes planes-${layout}`}>
      <Flight id={id} who="nguyen" size={0.86} trail={nguyen} view={view} />
      <Flight id={id} who="dat" size={layout === 'wide' ? 0.95 : 1.25} trail={dat} view={view} />
    </div>
  );
}

const pines = [[96, 566, 0.9], [138, 588, 1.15], [60, 604, 1], [690, 560, 0.8], [735, 574, 1], [782, 592, 1.2], [836, 612, 1.35]];

/** Bảo Lộc in the morning: Đạt taught there as a volunteer. */
export function Highland() {
  return (
    <>
    <svg className="picture" viewBox="0 0 900 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="hl-sky" x2="0" y2="1"><stop stopColor="#3f8fcb" /><stop offset=".3" stopColor="#92c7e4" /><stop offset=".52" stopColor="#fde7bd" /></linearGradient>
        <radialGradient id="hl-glow"><stop stopColor="#fff3cf" /><stop offset=".3" stopColor="#ffe6a8" stopOpacity=".6" /><stop offset="1" stopColor="#ffe6a8" stopOpacity="0" /></radialGradient>
        {[['1', '#8fbdd4', '#d3e6e6'], ['2', '#5e9fb5', '#b5d8d3'], ['3', '#38868a', '#7fbda9'], ['4', '#237064', '#4a9b78'], ['5', '#114f4a', '#1d6a58']].map(([key, from, to]) => (
          <linearGradient key={key} id={`hl-${key}`} x2="0" y2="1"><stop stopColor={from} /><stop offset="1" stopColor={to} /></linearGradient>
        ))}
        <clipPath id="hl-near"><path d="M0 700C170 610 330 640 480 706S760 770 900 690V1000H0z" /></clipPath>
        <clipPath id="hl-front"><path d="M0 846C190 780 380 812 540 868S800 912 900 872V1000H0z" /></clipPath>
      </defs>
      <path d="M0 0h900v1000H0z" fill="url(#hl-sky)" />
      <circle cx="300" cy="392" r="330" fill="url(#hl-glow)" /><circle cx="300" cy="392" r="52" fill="#fffaf0" />
      <g fill="#fff" opacity=".85"><path d={cloudShapes[2]} transform="translate(560 250) scale(1.1)" /><path d={cloudShapes[1]} transform="translate(90 170) scale(.8)" /></g>
      <path d="M0 468C90 420 150 404 232 440S370 398 452 372 610 440 690 424 830 380 900 404V760H0z" fill="url(#hl-1)" />
      <path d="M0 530C120 470 210 500 320 520S520 450 620 470 800 540 900 486V800H0z" fill="url(#hl-2)" />
      <path d="M0 600C140 556 250 580 390 604S640 540 740 552 850 580 900 566V840H0z" fill="url(#hl-3)" />
      {pines.map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M0-84 17-46H9L24-16H13L30 16H4V30H-4V16H-30L-13-16H-24L-9-46H-17z" fill="#1d5f60" />)}
      <path d="M0 700C170 610 330 640 480 706S760 770 900 690V1000H0z" fill="url(#hl-4)" />
      <g clipPath="url(#hl-near)" fill="none" stroke="#7cc08d" strokeOpacity=".55" strokeWidth="5" strokeDasharray="15 5" strokeLinecap="round">
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-20 ${722 + i * 25}C170 ${632 + i * 27} 330 ${662 + i * 26} 480 ${728 + i * 24}S760 ${792 + i * 20} 920 ${708 + i * 25}`} />)}
      </g>
      <path d="M520 1000C500 930 600 890 560 830S440 770 470 706l16 2c-10 56 110 70 130 122s-30 100 10 170z" fill="#f3d9a4" />
      {/* The school */}
      <g transform="translate(372 588)">
        <path d="M0 44h206v72H0z" fill="#fff2d8" /><path d="M150 44h56v72h-56z" fill="#ecd2a6" />
        <path d="M-16 48 14 2h162l46 46z" fill="#d9412c" /><path d="M176 2l46 46h-64z" fill="#a92b1d" />
        <path d="M22 62h26v26H22zM62 62h26v26H62zM166 62h24v26h-24z" fill="#2c5f8a" /><path d="M35 62v26M22 75h26M75 62v26M62 75h26M178 62v26M166 75h24" stroke="#fff2d8" strokeWidth="2" />
        <path d="M106 60h28v56h-28z" fill="#8a4a2c" />
        <path d="M-42 116V-46" stroke="#f4f4f4" strokeWidth="4" /><path d="M-40-44c14-6 26 6 44 0v28c-18 6-30-6-44 0z" fill="#da251d" /><path d="m-18-38 2.300 6.400 6.700.2-5.300 4.100 1.900 6.500-5.600-3.800-5.600 3.800 1.900-6.500-5.300-4.100 6.700-.2z" fill="#ffde3a" />
      </g>
      <path d="M0 846C190 780 380 812 540 868S800 912 900 872V1000H0z" fill="url(#hl-5)" />
      <g clipPath="url(#hl-front)" fill="none" stroke="#3f9477" strokeOpacity=".7" strokeWidth="12" strokeDasharray="26 7" strokeLinecap="round">
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M-30 ${878 + i * 38}C190 ${808 + i * 40} 380 ${842 + i * 38} 540 ${898 + i * 36}S800 ${942 + i * 30} 930 ${900 + i * 36}`} />)}
      </g>
    </svg>
    <Flight id="highland" who="dat" size={1.2} trail="M-60 560C120 600 300 520 330 420C352 330 240 310 236 390C236 480 420 440 500 340C560 270 620 210 720 168" view="0 0 900 1000" fill />
    </>
  );
}

const seats = Array.from({ length: 9 }, (_, i) => i * 106 - 24);

/** An empty stage: Nguyên spoke at TEDxUIT HCM. */
export function Stage() {
  const folds = (from: number, flip: number) => Array.from({ length: 6 }, (_, i) => (
    <path key={i} d={`M${from + flip * i * 31} 0h${flip * 31}c${flip * -8} 300 ${flip * 6} 540 ${flip * (10 - i * 3)} 790h${flip * -31}c${flip * -6}-260 ${flip * 6}-520 ${flip * -10}-790z`} fill={i % 2 ? '#17705f' : '#0e5147'} />
  ));
  return (
    <>
    <svg className="picture" viewBox="0 0 900 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="st-back" x2="0" y2="1"><stop stopColor="#08282d" /><stop offset="1" stopColor="#1f5f63" /></linearGradient>
        <linearGradient id="st-beam" x2="0" y2="1"><stop stopColor="#fff2c9" stopOpacity=".78" /><stop offset="1" stopColor="#ffd98a" stopOpacity=".16" /></linearGradient>
        <linearGradient id="st-floor" x2="0" y2="1"><stop stopColor="#8a4a34" /><stop offset="1" stopColor="#3a1a26" /></linearGradient>
        <radialGradient id="st-pool"><stop stopColor="#ffeab3" stopOpacity=".95" /><stop offset=".6" stopColor="#ffcf7a" stopOpacity=".5" /><stop offset="1" stopColor="#ffcf7a" stopOpacity="0" /></radialGradient>
        <linearGradient id="st-side"><stop stopColor="#03181a" stopOpacity=".7" /><stop offset="1" stopColor="#03181a" stopOpacity="0" /></linearGradient>
      </defs>
      <path d="M0 0h900v1000H0z" fill="url(#st-back)" />
      <circle cx="450" cy="430" r="300" fill="#2a7a7a" opacity=".5" /><circle cx="450" cy="430" r="216" fill="#3f9a94" opacity=".45" />
      <path d="M0 700h900v300H0z" fill="url(#st-floor)" />
      <path d="M0 700h900M0 726h900M0 760h900M0 802h900" stroke="#2c1220" strokeOpacity=".5" strokeWidth="2.500" />
      {folds(0, 1)}{folds(900, -1)}
      <path d="M0 0h210v790H0z" fill="url(#st-side)" /><path d="M900 0H690v790h210z" fill="url(#st-side)" transform="matrix(-1 0 0 1 1590 0)" />
      <path d="M0 0h900v64c-30 44-120 44-150 0-30 44-120 44-150 0-30 44-120 44-150 0-30 44-120 44-150 0-30 44-120 44-150 0C120 108 30 108 0 64z" fill="#125d50" />
      <path d="M0 0h900v30H0z" fill="#0a3a33" />
      <ellipse cx="450" cy="772" rx="290" ry="60" fill="url(#st-pool)" />
      <ellipse cx="450" cy="782" rx="172" ry="34" fill="#8d1710" /><ellipse cx="450" cy="774" rx="172" ry="34" fill="#e0341f" /><ellipse cx="450" cy="772" rx="150" ry="27" fill="none" stroke="#ff7a5c" strokeWidth="2.500" />
      <g><ellipse cx="450" cy="772" rx="32" ry="7" fill="#0b2426" /><path d="M450 770V524" stroke="#0b2426" strokeWidth="6" /><path d="M450 524l-34-22" stroke="#0b2426" strokeWidth="6" strokeLinecap="round" /><rect x="380" y="474" width="50" height="24" rx="12" transform="rotate(33 405 486)" fill="#e9ecf7" /><path d="M399 470l-13 20" stroke="#0b2426" strokeWidth="4" /></g>
      <path d="M414 20h72l176 752c-60 50-364 50-424 0z" fill="url(#st-beam)" />
      <path d="M404 6h92l10 34H394z" fill="#061d20" />
      <g fill="#061d20">
        {seats.map((x) => <path key={x} d={`M${x} 1000v-70c0-34 86-34 86 0v70z`} />)}
        {[1, 2, 4, 6, 7].map((i) => <path key={i} d={`M${seats[i] + 16} 928c0-20 12-22 14-32-14-18-10-50 13-50s27 32 13 50c2 10 14 12 14 32z`} />)}
      </g>
    </svg>
    <Flight id="stage" who="nguyen" size={1.1} trail="M960 620C820 640 640 600 620 500C606 410 720 400 716 480C706 560 520 520 470 420C430 330 520 280 640 236" view="0 0 900 1000" fill />
    </>
  );
}
