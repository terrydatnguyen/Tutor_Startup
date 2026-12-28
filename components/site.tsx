// Both languages share one layout and one page component; app/(vi) and app/en only choose the language.
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { content } from '@/content';
import { fontClass } from '@/lib/fonts';
import { findPage, href, pageKeys, routes, type Lang, type PageKey } from '@/lib/routes';
import { siteUrl } from '@/lib/site';
import { FounderProfile } from './founder';
import { Header } from './header';
import { RegisterProvider } from './register';
import {
  AboutFull, AboutIntro, Community, Contact, Faq, FinalCta, Footer, Founders, Hero, Highlights, Journey, Legal, Method,
  MethodImage, Paths, Programs, Results, SubjectExplorer, Why, type SectionProps,
} from './sections';

export const viewport: Viewport = { themeColor: '#102C3C' };

export function SiteLayout({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = content[lang];
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'D&N Academy',
    alternateName: 'Dat & Nguyen Academy',
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    slogan: t.slogan,
    founder: [t.founders.dat.name, t.founders.nguyen.name].map((name) => ({ '@type': 'Person', name })),
  };
  return (
    <html lang={lang} className={fontClass} data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">{t.ui.skip}</a>
        <RegisterProvider lang={lang} form={t.form} privacyHref={href(lang, 'privacy')}>
          <Header lang={lang} nav={t.nav} ui={t.ui} />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer t={t} lang={lang} />
        </RegisterProvider>
        <JsonLd data={organization} />
      </body>
    </html>
  );
}

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

const pages: Record<PageKey, (props: SectionProps) => ReactNode> = {
  home: (p) => <><Hero {...p} /><Highlights {...p} /><AboutIntro {...p} /><Paths {...p} /><Founders {...p} /><Programs {...p} /><Why {...p} /><Method {...p} /><Results {...p} /><Community {...p} /><Faq {...p} /><FinalCta {...p} /></>,
  about: (p) => <><AboutFull {...p} /><Why {...p} /><Community {...p} /><FinalCta {...p} /></>,
  tutors: (p) => <><Founders {...p} top /><Paths {...p} /><FinalCta {...p} /></>,
  dat: (p) => <><FounderProfile {...p} founder="dat" /><FinalCta {...p} /></>,
  nguyen: (p) => <><FounderProfile {...p} founder="nguyen" /><FinalCta {...p} /></>,
  programs: (p) => <><Programs {...p} top /><SubjectExplorer {...p} /><FinalCta {...p} /></>,
  method: (p) => <><Method {...p} top /><MethodImage {...p} /><Journey {...p} /><FinalCta {...p} /></>,
  results: (p) => <><Results {...p} top /><FinalCta {...p} /></>,
  faq: (p) => (
    <>
      <Faq {...p} top />
      <FinalCta {...p} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: p.t.faq.items.map((item) => ({ '@type': 'Question', name: item.title, acceptedAnswer: { '@type': 'Answer', text: item.text } })),
      }} />
    </>
  ),
  contact: (p) => <><Contact {...p} /><Journey {...p} /></>,
  privacy: (p) => <Legal title={p.t.meta.privacy.title} items={p.t.privacy} />,
  terms: (p) => <Legal title={p.t.meta.terms.title} items={p.t.terms} />,
};

type PageParams = { params: Promise<{ slug?: string[] }> };

export function createPage(lang: Lang) {
  return {
    async Page({ params }: PageParams) {
      const key = findPage(lang, (await params).slug);
      if (!key) notFound();
      return pages[key]({ t: content[lang], lang });
    },
    params: () => pageKeys.map((key) => ({ slug: routes[key][lang].split('/').filter(Boolean) })),
    async metadata({ params }: PageParams): Promise<Metadata> {
      const key = findPage(lang, (await params).slug);
      if (!key) return {};
      const { title, description } = content[lang].meta[key];
      const fullTitle = key === 'home' ? title : `${title} | D&N Academy`;
      return {
        metadataBase: new URL(siteUrl),
        title: fullTitle,
        description,
        alternates: { canonical: href(lang, key), languages: { vi: href('vi', key), en: href('en', key), 'x-default': href('vi', key) } },
        openGraph: {
          type: 'website', siteName: 'D&N Academy', title: fullTitle, description, url: href(lang, key),
          locale: lang === 'vi' ? 'vi_VN' : 'en_US', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'D&N Academy' }],
        },
        twitter: { card: 'summary_large_image' },
      };
    },
  };
}
