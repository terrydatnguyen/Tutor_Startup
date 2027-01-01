'use client';

import { useEffect, useRef, useState } from 'react';

/** A drop-down list in which several options can be ticked. */
export function MultiSelect<T extends string>({
  id, labelId, placeholder, done, options, value, onChange, errorId,
}: {
  id: string;
  labelId: string;
  placeholder: string;
  done: string;
  options: { value: T; label: string }[];
  value: T[];
  onChange: (value: T[]) => void;
  /** Set while the field has an error: the id of its message. */
  errorId?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const chosen = options.filter((option) => value.includes(option.value));

  useEffect(() => {
    if (!open) return;
    list.current?.scrollIntoView({ block: 'nearest' });
    // Safari does not focus a clicked label or button, so a blur event cannot tell inside from outside.
    // Chrome moves the focus to the dialog around the list when a label is pressed; that is not leaving either.
    const leave = (event: Event) => {
      const target = event.target as Node;
      if (root.current?.contains(target) || (event.type === 'focusin' && target.contains(root.current))) return;
      setOpen(false);
    };
    // Escape closes only the list, not the form around it, wherever the focus is.
    const escape = (event: Event) => {
      if (event instanceof KeyboardEvent && event.key !== 'Escape') return;
      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('keydown', escape, true);
    document.addEventListener('cancel', escape, true);
    document.addEventListener('pointerdown', leave);
    document.addEventListener('focusin', leave);
    return () => {
      document.removeEventListener('keydown', escape, true);
      document.removeEventListener('cancel', escape, true);
      document.removeEventListener('pointerdown', leave);
      document.removeEventListener('focusin', leave);
    };
  }, [open]);

  function close() {
    setOpen(false);
    button.current?.focus();
  }

  return (
    <div ref={root} className="multi">
      <button
        ref={button}
        type="button"
        id={id}
        className="multi-button"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${labelId} ${id}`}
        aria-describedby={errorId}
        data-invalid={errorId ? true : undefined}
        data-empty={chosen.length === 0 || undefined}
        onClick={() => setOpen(!open)}
      >
        {chosen.map((option) => option.label).join(', ') || placeholder}
      </button>
      {open && (
        <div ref={list} id={`${id}-list`} className="multi-list" role="group" aria-labelledby={labelId}>
          <div>
            {options.map((option) => (
              <label key={option.value}>
                <input
                  type="checkbox"
                  checked={value.includes(option.value)}
                  onChange={(event) => onChange(event.target.checked ? [...value, option.value] : value.filter((item) => item !== option.value))}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          <button type="button" onClick={close}>{done}</button>
        </div>
      )}
    </div>
  );
}
