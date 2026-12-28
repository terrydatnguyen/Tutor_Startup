'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import type { Content } from '@/content';
import { href, pageKeys, type Lang, type PageKey } from '@/lib/routes';
import { Logo } from './logo';
import { RegisterButton } from './register';

export function Header({ lang, nav, ui }: { lang: Lang; nav: Content['nav']; ui: Content['ui'] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = pageKeys.find((key) => href(lang, key) === pathname);
  const section: PageKey | undefined = current === 'dat' || current === 'nguyen' ? 'tutors' : current;
  const other: Lang = lang === 'vi' ? 'en' : 'vi';

  return (
    <header className="header" data-open={open || undefined} onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}>
      <div className="header-bar">
        <Link href={href(lang, 'home')} className="header-logo" aria-label="D&N Academy" onClick={() => setOpen(false)}><Logo /></Link>
        <nav id="main-nav" aria-label={ui.mainNav}>
          <ul>
            {(Object.keys(nav) as (keyof typeof nav)[]).map((key) => (
              <li key={key}>
                <Link href={href(lang, key)} aria-current={section === key ? 'page' : undefined} onClick={() => setOpen(false)}>{nav[key]}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <a className="lang" href={href(other, current ?? 'home')} hrefLang={other} lang={other} aria-label={ui.otherLang}>{ui.otherLangShort}</a>
        <RegisterButton className="button small">{ui.register}</RegisterButton>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
          {open ? ui.closeMenu : ui.menu}
        </button>
      </div>
    </header>
  );
}
