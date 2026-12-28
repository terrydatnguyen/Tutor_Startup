import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Content } from '@/content';
import { landmarkPhoto, portraits, type FounderKey } from '@/content/facts';
import { publicContacts } from '@/lib/contact';
import { href, type Lang } from '@/lib/routes';
import { PickList } from './disclosure';
import { Explorer } from './explorer';
import { LogoMark } from './logo';
import { RegisterButton } from './register';

export type SectionProps = { t: Content; lang: Lang; top?: boolean };

/** Section title: the page's h1 when the section opens a page, otherwise an h2. */
export function Title({ top, children }: { top?: boolean; children: ReactNode }) {
  return top ? <h1 className="title">{children}</h1> : <h2 className="title">{children}</h2>;
}

export function Hero({ t, lang }: SectionProps) {
  return (
    <section className="hero">
      <div className="hero-text">
        <p className="hero-eyebrow">{t.hero.eyebrow}</p>
        <h1>{t.hero.headline.map((line) => <span key={line}>{line} </span>)}</h1>
        <p className="lead">{t.hero.lead}</p>
        <p>{t.hero.text}</p>
        <div className="actions">
          <RegisterButton>{t.hero.primary}</RegisterButton>
          <Link className="button outline" href={href(lang, 'tutors')}>{t.hero.secondary}</Link>
        </div>
      </div>
      <figure className="hero-image">
        <Image src="/images/hero-study-table.jpg" alt={t.hero.imageAlt} fill preload sizes="(max-width: 900px) 100vw, 45vw" />
        <figcaption>{t.ui.illustration}</figcaption>
      </figure>
    </section>
  );
}

export function Highlights({ t }: SectionProps) {
  return (
    <section className="highlights navy" aria-labelledby="highlights-title">
      <div className="container">
        <h2 id="highlights-title" className="sr-only">{t.highlights.title}</h2>
        <ul>
          {t.highlights.items.map((item) => <li key={item.label}><strong>{item.value}</strong><span>{item.label}</span></li>)}
          <li className="highlights-note">{t.highlights.note}</li>
        </ul>
      </div>
    </section>
  );
}

export function AboutIntro({ t, lang }: SectionProps) {
  return (
    <section className="section">
      <div className="container split">
        <Title>{t.about.title}</Title>
        <div className="prose">
          <p className="lead">{t.about.paragraphs[0]}</p>
          <p>{t.about.paragraphs[1]}</p>
          <p>{t.about.paragraphs[3]}</p>
          <Link className="link" href={href(lang, 'about')}>{t.about.more}</Link>
        </div>
      </div>
    </section>
  );
}

export function AboutFull({ t }: SectionProps) {
  const [first, ...rest] = t.about.paragraphs;
  return (
    <>
      <section className="section page-top">
        <div className="container split">
          <Title top>{t.about.title}</Title>
          <div className="prose">
            <p className="lead">{first}</p>
            {rest.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </section>
      <figure className="wide-image reveal">
        <Image src="/images/library-curve.jpg" alt={t.about.imageAlt} fill sizes="100vw" />
      </figure>
      <section className="section white">
        <div className="container statements">
          <div><h2>{t.about.visionTitle}</h2><p>{t.about.vision}</p></div>
          <div><h2>{t.about.missionTitle}</h2><p>{t.about.mission}</p></div>
        </div>
        <div className="container">
          <h2 className="subtitle">{t.about.valuesTitle}</h2>
          <dl className="ruled three">
            {t.about.values.map((value) => <div key={value.title}><dt>{value.title}</dt><dd>{value.text}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}

/** Two educations drawn as two lines that meet at the same university. */
export function Paths({ t, lang }: SectionProps) {
  const row = (key: FounderKey) => (
    <div className={`path path-${key}`}>
      <h3><Link href={href(lang, key)}>{t.founders[key].name}</Link></h3>
      <ol>{t.paths[key].map((stop) => <li key={stop}>{stop}</li>)}</ol>
    </div>
  );
  return (
    <section className="section white">
      <div className="container">
        <Title>{t.paths.title}</Title>
        <p className="intro">{t.paths.intro}</p>
        <div className="paths reveal">
          <svg viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true">
            <path className="line-dat" d="M0 40H800C930 40 930 100 1060 100H1200" />
            <path className="line-nguyen" d="M0 160H800C930 160 930 100 1060 100" />
          </svg>
          {row('dat')}
          {row('nguyen')}
          <p className="path-joint"><LogoMark size={36} /><span>{t.paths.joint}</span></p>
        </div>
        <div className="strengths">
          {(['dat', 'nguyen'] as const).map((key) => (
            <div key={key}>
              <h3>{t.founders[key].name}</h3>
              <ul className={`strength-${key}`}>{t.paths.strengths[key].map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Portrait({ t, founder, large }: { t: Content; founder: FounderKey; large?: boolean }) {
  const source = portraits[founder];
  const { name } = t.founders[founder];
  return (
    <figure className={`portrait portrait-${founder}`}>
      {source ? (
        <Image src={source} alt={name} fill sizes={large ? '(max-width: 900px) 100vw, 400px' : '(max-width: 700px) 100vw, 300px'} />
      ) : (
        <figcaption><LogoMark size={56} /><span>{name}</span><small>{t.founders.placeholder}</small></figcaption>
      )}
    </figure>
  );
}

export function Founders({ t, lang, top }: SectionProps) {
  return (
    <section className={top ? 'section page-top' : 'section'}>
      <div className="container">
        <Title top={top}>{t.founders.title}</Title>
        <p className="intro">{t.founders.intro}</p>
        <div className="founders">
          {(['dat', 'nguyen'] as const).map((key) => {
            const founder = t.founders[key];
            return (
              <article key={key}>
                <Portrait t={t} founder={key} />
                <div>
                  <h3>{founder.name}</h3>
                  <p className="role">{founder.role}</p>
                  <p>{founder.summary}</p>
                  <ul className="facts">{founder.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
                  <Link className="link" href={href(lang, key)}>{t.founders.view}<span className="sr-only"> {founder.name}</span></Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Programs({ t, top }: SectionProps) {
  const text = t.programs;
  return (
    <section className={top ? 'section page-top' : 'section white'}>
      <div className="container">
        <Title top={top}>{text.title}</Title>
        <p className="intro">{text.intro}</p>
        <PickList
          items={text.items.map((item) => ({
            key: item.curriculum,
            label: item.name,
            panel: (
              <>
                <p className="audience">{item.audience}</p>
                <p className="lead">{item.text}</p>
                <ul className="points">{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
                {item.subjects.length > 0 && <p><strong>{text.subjectsLabel}:</strong> {item.subjects.join(', ')}.</p>}
                <RegisterButton className="button outline" prefill={{ curriculum: item.curriculum }}>{text.cta}</RegisterButton>
              </>
            ),
          }))}
        />
        <p className="note">{text.note}</p>
      </div>
    </section>
  );
}

export function SubjectExplorer({ t }: SectionProps) {
  return (
    <section className="section white" id="subjects">
      <div className="container">
        <Title>{t.explorer.title}</Title>
        <p className="intro">{t.explorer.intro}</p>
        <Explorer text={t.explorer} options={t.form.options} />
        <p className="note">{t.programs.note}</p>
      </div>
    </section>
  );
}

export function Why({ t }: SectionProps) {
  return (
    <section className="section navy">
      <div className="container split">
        <Title>{t.why.title}</Title>
        <dl className="ruled">
          {t.why.items.map((item) => <div key={item.title} className="reveal"><dt>{item.title}</dt><dd>{item.text}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

export function Method({ t, top }: SectionProps) {
  return (
    <section className={top ? 'section page-top' : 'section'}>
      <div className="container">
        <Title top={top}>{t.method.title}</Title>
        <p className="intro">{t.method.intro}</p>
        <PickList
          aside="ring"
          items={t.method.steps.map((step, index) => ({
            key: step.title,
            label: <><span className="step-number">{index + 1}</span>{step.title}</>,
            panel: <p>{step.text}</p>,
          }))}
        />
      </div>
    </section>
  );
}

export function MethodImage({ t }: SectionProps) {
  return (
    <figure className="wide-image reveal">
      <Image src="/images/writing-notes.jpg" alt={t.method.imageAlt} fill sizes="100vw" />
    </figure>
  );
}

export function Journey({ t }: SectionProps) {
  return (
    <section className="section white">
      <div className="container">
        <Title>{t.journey.title}</Title>
        <ol className="journey">
          {t.journey.steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.text}</p></li>)}
        </ol>
      </div>
    </section>
  );
}

export function CaseStudies({ t }: { t: Content }) {
  const text = t.results;
  return (
    <div className="cases">
      {text.cases.map((item) => (
        <article key={item.subject} className="case">
          <h3>{item.subject}</h3>
          <div className="case-scores">
            <p><span>{text.before}</span><strong>{item.before}</strong></p>
            <p className="case-after"><span>{text.after}</span><strong>{item.after}</strong></p>
          </div>
          <div className="scale" aria-hidden="true">
            <i style={{ left: `${parseFloat(item.before) * 10}%`, right: `${100 - parseFloat(item.after) * 10}%` }} />
            <span>0</span><span>5</span><span>10</span>
          </div>
          <p className="hint">{text.scale}</p>
          <p>{item.text}</p>
          <dl className="case-facts">
            <div><dt>{text.tutorLabel}</dt><dd>{t.founders.dat.name}</dd></div>
            <div><dt>{text.formatLabel}</dt><dd>{item.format}</dd></div>
            <div><dt>{text.durationLabel}</dt><dd>{item.duration}</dd></div>
          </dl>
        </article>
      ))}
    </div>
  );
}

export function Results({ t, top }: SectionProps) {
  return (
    <section className={top ? 'section page-top results-top' : 'section white'}>
      <div className="container">
        <Title top={top}>{t.results.title}</Title>
        <CaseStudies t={t} />
        <p className="note">{t.results.disclaimer}</p>
      </div>
      {top && (
        <figure className="wide-image reveal">
          <Image src="/images/online-learning.jpg" alt={t.results.imageAlt} fill sizes="100vw" />
        </figure>
      )}
    </section>
  );
}

export function Community({ t }: SectionProps) {
  const text = t.community;
  return (
    <section className="section community">
      <div className="container split">
        <div>
          <Title>{text.title}</Title>
          {text.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div>
          <h3>{text.areasTitle}</h3>
          <ul className="points single">{text.areas.map((area) => <li key={area}>{area}</li>)}</ul>
          <p className="hint">{text.note}</p>
        </div>
      </div>
      <figure className="city reveal">
        <Image src="/images/landmark-81.jpg" alt={text.imageAlt} fill sizes="100vw" />
        <figcaption>
          {t.ui.photo}: <a href={landmarkPhoto.source}>{landmarkPhoto.author}</a>, <a href={landmarkPhoto.licenseUrl}>{landmarkPhoto.license}</a>
        </figcaption>
      </figure>
    </section>
  );
}

export function Faq({ t, lang, top }: SectionProps) {
  // The home page answers the questions parents ask first; the FAQ page has all twelve.
  const items = top ? t.faq.items : [0, 5, 7, 8, 11].map((index) => t.faq.items[index]);
  return (
    <section className={top ? 'section page-top' : 'section'}>
      <div className="container split">
        <div>
          <Title top={top}>{t.faq.title}</Title>
          {!top && <Link className="link" href={href(lang, 'faq')}>{t.faq.more}</Link>}
        </div>
        <div className="faq">
          {items.map((item) => <details key={item.title}><summary>{item.title}</summary><p>{item.text}</p></details>)}
        </div>
      </div>
    </section>
  );
}

export function Contact({ t }: SectionProps) {
  const text = t.contact;
  return (
    <section className="section page-top">
      <div className="container split contact">
        <div>
          <Title top>{text.title}</Title>
          <p className="lead">{text.text}</p>
          <RegisterButton>{text.cta}</RegisterButton>
          <h2 className="subtitle">{text.prepareTitle}</h2>
          <ul className="points single">{text.prepare.map((item) => <li key={item}>{item}</li>)}</ul>
          {publicContacts.length > 0 && (
            <>
              <h2 className="subtitle">{text.direct}</h2>
              {publicContacts.map((person) => (
                <p key={person.email}>
                  <strong>{person.name}</strong><br />
                  {text.phone}: <a href={`tel:${person.phone}`}>{person.phone}</a> · <a href={`https://zalo.me/${person.phone}`}>Zalo</a><br />
                  {text.email}: <a href={`mailto:${person.email}`}>{person.email}</a>
                </p>
              ))}
            </>
          )}
        </div>
        <figure className="tall-image">
          <Image src="/images/library-aisle.jpg" alt={text.imageAlt} fill preload sizes="(max-width: 900px) 100vw, 50vw" />
        </figure>
      </div>
    </section>
  );
}

export function FinalCta({ t }: SectionProps) {
  return (
    <section className="final navy">
      <div className="container">
        <h2>{t.final.title}</h2>
        <p className="lead">{t.final.text}</p>
        <RegisterButton className="button gold">{t.final.cta}</RegisterButton>
        <p className="slogan">D&amp;N Academy. {t.slogan}</p>
      </div>
    </section>
  );
}

export function Legal({ title, items }: { title: string; items: { title: string; text: string }[] }) {
  return (
    <section className="section page-top">
      <div className="container split">
        <Title top>{title}</Title>
        <div className="prose">{items.map((item) => <section key={item.title}><h2>{item.title}</h2><p>{item.text}</p></section>)}</div>
      </div>
    </section>
  );
}

export function Footer({ t, lang }: SectionProps) {
  const link = (key: Parameters<typeof href>[1], label: string) => <li key={key}><Link href={href(lang, key)}>{label}</Link></li>;
  return (
    <footer className="footer navy">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand"><LogoMark size={48} /><span>D&amp;N Academy</span></p>
            <p>{t.footer.intro}</p>
            <RegisterButton className="button gold small">{t.ui.register}</RegisterButton>
          </div>
          <nav aria-label={t.footer.explore}>
            <h2>{t.footer.explore}</h2>
            <ul>{(['about', 'method', 'results', 'faq', 'contact'] as const).map((key) => link(key, t.nav[key]))}</ul>
          </nav>
          <nav aria-label={t.footer.programs}>
            <h2>{t.footer.programs}</h2>
            <ul>{t.programs.items.map((item) => <li key={item.curriculum}><Link href={href(lang, 'programs')}>{item.name}</Link></li>)}</ul>
          </nav>
          <nav aria-label={t.footer.tutors}>
            <h2>{t.footer.tutors}</h2>
            <ul>{link('dat', t.founders.dat.name)}{link('nguyen', t.founders.nguyen.name)}</ul>
            <h2>{t.footer.legal}</h2>
            <ul>{link('privacy', t.meta.privacy.title)}{link('terms', t.meta.terms.title)}</ul>
          </nav>
        </div>
        {publicContacts.map((person) => <p key={person.email}>{person.name}: <a href={`tel:${person.phone}`}>{person.phone}</a>, <a href={`mailto:${person.email}`}>{person.email}</a></p>)}
        <p className="disclosure">{t.footer.disclosure}</p>
        <p className="disclosure">{t.footer.photos}</p>
        <p className="disclosure">© 2026 D&amp;N Academy</p>
      </div>
    </footer>
  );
}
