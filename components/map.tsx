/** The Saigon River between Bình Thạnh and Quận 4, drawn from memory of the real bends. A picture, not a map to navigate by. */
const river = 'M560 -30C600 60 560 130 500 178C420 240 338 280 326 366C318 440 372 512 470 532C580 552 660 500 830 528';
const spots = [[55.5, 29], [33, 51], [21, 64], [70, 56], [36, 81], [27, 20]];
const trees = [[70, 70], [112, 96], [92, 128], [690, 150], [724, 188], [668, 204], [760, 300], [486, 410], [512, 440], [650, 300], [60, 330], [90, 640], [560, 640], [610, 664], [700, 612], [318, 36], [340, 62]];

export function RiverMap({ areas, caption }: { areas: string[]; caption: string }) {
  return (
    <figure className="map">
      <div>
        <svg viewBox="0 0 800 700" aria-hidden="true">
          <path d="M0 0h800v700H0z" fill="#e4f2e6" />
          <g fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round">
            <path d="M-20 170C120 150 240 90 380 -20M-20 420C90 400 200 420 330 380M130 -20C150 140 90 300 180 470S150 640 170 720M250 300C240 380 260 440 320 470M326 366C440 350 560 330 820 380M500 178C600 210 700 250 820 230M610 40C640 200 620 330 660 500M250 720C300 640 420 600 520 600M700 720C690 650 660 580 640 520" />
          </g>
          <g fill="none" strokeLinecap="round">
            <path d="M340 300C280 262 230 268 170 286S60 268 -20 280M336 470C270 474 210 520 120 546S30 590 -20 596M520 540C480 620 390 668 210 716" stroke="#8fd0dc" strokeWidth="13" />
            <path d={river} stroke="#8fd0dc" strokeWidth="58" />
            <path d={river} stroke="#b5e2ea" strokeWidth="3" strokeDasharray="34 46" />
            <path d="M470 150 560 196M290 372 372 360M318 502 366 470" stroke="#fff" strokeWidth="9" />
          </g>
          {trees.map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><circle r="15" fill="#6dbb8b" /><circle cx="-4" cy="-5" r="8" fill="#93d0a5" /></g>)}
          <g transform="translate(420 178)">
            <path d="M-26 12V-58h12V12zM-14 12V-84h12V12zM-2 12v-112h10V12zM8 12V-84h12V12zM20 12V-58h12V12z" fill="#0f7560" /><path d="M-26 12V-58h12V12zM-14 12V-84h12V12z" fill="#ffd257" />
          </g>
          <g transform="translate(250 334)">
            <path d="M-26 10v-46h18v46zM10 10v-52h18v52z" fill="#0f7560" /><path d="M-8 10v-66H10v66z" fill="#ffd257" />
          </g>
        </svg>
        <ul>{areas.map((area, index) => <li key={area} className={index < 2 ? 'main' : undefined} style={{ left: `${spots[index][0]}%`, top: `${spots[index][1]}%` }}>{area}</li>)}</ul>
      </div>
      <figcaption className="hint">{caption}</figcaption>
    </figure>
  );
}
