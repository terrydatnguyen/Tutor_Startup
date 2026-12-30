'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Content } from '@/content';
import { href, pageKeys, routes, type Lang } from '@/lib/routes';
import { NavIcon } from './marks';

export function Header({ lang, nav, ui }: { lang: Lang; nav: Content['nav']; ui: Content['ui'] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  // A person's page belongs to the records page, in both languages.
  const parts = pathname.split('/');
  const person = parts.at(-2) === routes.records[lang] ? `/${parts.at(-1)}` : '';
  const current = pageKeys.find((key) => href(lang, key) + person === pathname);
  const other: Lang = lang === 'vi' ? 'en' : 'vi';

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <header className="header" data-scrolled={scrolled || undefined}>
      <div className="container">
        <Link href={href(lang, 'home')} className="brand">D&amp;N Academy</Link>
        <nav aria-label={ui.mainNav}>
          <ul>
            {(Object.keys(nav) as (keyof typeof nav)[]).map((key) => (
              <li key={key}><Link href={href(lang, key)} aria-current={current === key ? 'page' : undefined}><NavIcon name={key} />{nav[key]}</Link></li>
            ))}
          </ul>
        </nav>
        <a className="lang" href={href(other, current ?? 'home') + person} hrefLang={other} lang={other} aria-label={ui.otherLang}>{ui.otherLangShort}</a>
      </div>
    </header>
  );
}
