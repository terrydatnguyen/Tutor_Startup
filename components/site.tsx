// Both languages share one layout and one page component; app/(vi) and app/en only choose the language.
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { content } from '@/content';
import { founderKeys, personKeys } from '@/content/facts';
import { fontClass } from '@/lib/fonts';
import { findPage, findPerson, href, pageKeys, personHref, routes, type Lang, type PageKey } from '@/lib/routes';
import { siteUrl } from '@/lib/site';
import { Header } from './header';
import { Faq, Final, Footer, Home, Legal, Record, Records, /* Story, */ type PageProps } from './pages';
import { RegisterProvider } from './register';

export const viewport: Viewport = { themeColor: '#C9E9F4' };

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
    founder: founderKeys.map((key) => ({ '@type': 'Person', name: t.people.list[key].name })),
  };
  return (
    <html lang={lang} className={fontClass} data-scroll-behavior="smooth" suppressHydrationWarning>
      {/* Browser extensions add attributes to <html> and <body> before React starts; only those two are exempt. */}
      <body suppressHydrationWarning>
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

const pages: Record<PageKey, (props: PageProps) => ReactNode> = {
  home: (p) => <><Home {...p} /><Final {...p} /></>,
  records: (p) => <><Records {...p} /><Final {...p} /></>,
  // story: (p) => <><Story {...p} /><Final {...p} /></>,
  faq: (p) => (
    <>
      <Faq {...p} />
      <Final {...p} />
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: p.t.faq.groups.flatMap((group) => group.items).map((item) => ({ '@type': 'Question', name: item.title, acceptedAnswer: { '@type': 'Answer', text: item.text } })),
      }} />
    </>
  ),
  privacy: (p) => <Legal title={p.t.meta.privacy.title} items={p.t.privacy} />,
  terms: (p) => <Legal title={p.t.meta.terms.title} items={p.t.terms} />,
};

type PageParams = { params: Promise<{ slug?: string[] }> };

export function createPage(lang: Lang) {
  return {
    async Page({ params }: PageParams) {
      const { slug } = await params;
      const person = findPerson(lang, slug);
      if (person) return <Record t={content[lang]} lang={lang} person={person} />;
      const key = findPage(lang, slug);
      if (!key) notFound();
      return pages[key]({ t: content[lang], lang });
    },
    params: () => [
      ...pageKeys.map((key) => ({ slug: routes[key][lang].split('/').filter(Boolean) })),
      ...personKeys.map((person) => ({ slug: [routes.records[lang], person] })),
    ],
    async metadata({ params }: PageParams): Promise<Metadata> {
      const { slug } = await params;
      const person = findPerson(lang, slug);
      const key = findPage(lang, slug);
      if (!person && !key) return {};
      const { meta, people, slogan } = content[lang];
      const { title, description } = person ? { title: people.list[person].name, description: people.list[person].summary } : meta[key!];
      const path = (to: Lang) => (person ? personHref(to, person) : href(to, key!));
      const fullTitle = key === 'home' ? title : `${title} | D&N Academy`;
      // A shared link to the home page shows only the name and the slogan; search engines keep the longer title.
      const shared = key === 'home' ? { title: `D&N Academy – ${slogan}`, description: slogan } : { title: fullTitle, description };
      return {
        metadataBase: new URL(siteUrl),
        title: fullTitle,
        description,
        alternates: { canonical: path(lang), languages: { vi: path('vi'), en: path('en'), 'x-default': path('vi') } },
        openGraph: {
          type: 'website', siteName: 'D&N Academy', ...shared, url: path(lang),
          locale: lang === 'vi' ? 'vi_VN' : 'en_US', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'D&N Academy' }],
        },
        twitter: { card: 'summary_large_image', ...shared },
      };
    },
  };
}
