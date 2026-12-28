'use client';

import { useId, useState, type ReactNode } from 'react';

/**
 * A list where one item is always open. On wide screens the open panel sits beside the list,
 * on small screens directly under its button.
 */
export function PickList({ items, aside }: { items: { key: string; label: ReactNode; panel: ReactNode }[]; aside?: 'ring' }) {
  const [active, setActive] = useState(0);
  const id = useId();
  return (
    <div className={aside ? 'pick with-ring' : 'pick'}>
      {aside && <Ring count={items.length} active={active} />}
      <div className="pick-items">
        {items.map((item, index) => (
          <div key={item.key} className="pick-item" data-active={index === active || undefined}>
            <h3>
              <button type="button" aria-expanded={index === active} aria-controls={`${id}-${index}`} onClick={() => setActive(index)}>{item.label}</button>
            </h3>
            <div id={`${id}-${index}`} className="pick-panel" hidden={index !== active}>{item.panel}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The teaching cycle: an arc per step, the current one highlighted. */
function Ring({ count, active }: { count: number; active: number }) {
  const point = (angle: number, radius: number) => [160 + radius * Math.sin(angle), 160 - radius * Math.cos(angle)].map((n) => n.toFixed(2)).join(' ');
  const step = (2 * Math.PI) / count;
  return (
    <svg className="ring" viewBox="0 0 320 320" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <g key={index} data-active={index === active || undefined}>
          <path d={`M${point(index * step + 0.05, 128)}A128 128 0 0 1 ${point((index + 1) * step - 0.05, 128)}`} />
          <path className="ring-tip" d={`M${point((index + 1) * step - 0.13, 117)}L${point((index + 1) * step - 0.05, 128)}L${point((index + 1) * step - 0.13, 139)}`} />
          <text x={160 + 92 * Math.sin((index + 0.5) * step)} y={160 - 92 * Math.cos((index + 0.5) * step)}>{index + 1}</text>
        </g>
      ))}
    </svg>
  );
}
