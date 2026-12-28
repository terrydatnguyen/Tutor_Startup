/** Small line drawings used across the site. */
export const Tick = () => (
  <svg className="tick" viewBox="0 0 32 28" aria-hidden="true"><path d="M3 15l9 10L29 3" /></svg>
);

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 28 20" aria-hidden="true"><path d="M1 10h25M18 2l8 8-8 8" /></svg>
);

/** The paper plane on every sign-up button. */
export const Send = () => (
  <span className="send" aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M28 4 3 14l8 4z" /><path d="M28 4 11 18l1 9 5-6 6 4z" opacity=".72" /></svg></span>
);

const icons = {
  home: 'M4 14 16 4l12 10M7 12v15h7v-8h4v8h7V12',
  records: 'M7 4h18v24H7zM12 21c0-5 8-5 8 0M16 9.500a3 3 0 1 0 .01 0z',
  story: 'M16 8c-3-3-8-3-12-2v19c4-1 9-1 12 2 3-3 8-3 12-2V6c-4-1-9-1-12 2zM16 8v19',
  faq: 'M4 6h24v17H16l-6 5v-5H4zM13 12c0-4 6-4 6 0 0 2-3 2-3 4M16 19.200v.1',
};
/** Icons of the bar at the bottom of a phone screen. */
export const NavIcon = ({ name }: { name: keyof typeof icons }) => (
  <svg className="nav-icon" viewBox="0 0 32 32" aria-hidden="true"><path d={icons[name]} /></svg>
);
