import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Content } from '@/content';
import { facts, founderKeys, personKeys, tutorKeys, type PersonKey } from '@/content/facts';
import { publicContacts } from '@/lib/contact';
import { href, personHref, type Lang } from '@/lib/routes';
import { RiverMap } from './map';
import { Arrow, Tick } from './marks';
import { MotionToggle } from './motion';
import { RegisterButton } from './register';
import { City, Clouds, Highland, Plane, Planes, Stage } from './scene';
import { Subjects } from './subjects';
import { TutorRecord } from './tutor-record';

export type PageProps = { t: Content; lang: Lang };
type Item = { title: string; text: string };

/** Where each teaching area sits along the drawn river bank, in percent of the drawing. Schematic, not a map. */
const pins = [69.4, 46.5, 34, 58, 9, 85];

/** Home: the banner, then subjects, people, places and the trial lesson. */
export function Home({ t, lang }: PageProps) {
  const { team, places, trial } = t;
  return (
    <>
      <section className="hero morning">
        <Clouds row="far" />
        <City id="morning"><ul className="pins">{t.areas.map((area, index) => <li key={area} style={{ left: `${pins[index]}%` }}>{area}</li>)}</ul></City>
        <Clouds row="near" />
        <Planes id="wide" layout="wide" /><Planes id="tall" layout="tall" />
        <div className="container hero-text">
          <h1>{t.hero.title.map((line) => <span key={line}>{line} </span>)}</h1>
        </div>
        <MotionToggle pause={t.ui.pause} play={t.ui.play} />
      </section>

      <Subjects t={t} />

      <section className="container team">
        <h2>{team.title}</h2>
        <div className="cards">{founderKeys.map((key) => <PersonCard key={key} t={t} lang={lang} person={key} />)}</div>
        {tutorKeys.length > 0 && <><h2>{team.tutors}</h2><div className="cards">{tutorKeys.map((key) => <PersonCard key={key} t={t} lang={lang} person={key} />)}</div></>}
      </section>

      <section className="places">
        <div className="container">
          <div><h2>{places.title}</h2><p>{places.text}</p></div>
          <RiverMap areas={t.areas} caption={places.caption} />
        </div>
      </section>

      <section className="container trial">
        <h2>{trial.title}</h2>
        <ol>{trial.steps.map((step, index) => <li key={step.title}><strong>{index + 1}</strong><h3>{step.title}</h3><p>{step.text}</p></li>)}</ol>
      </section>
    </>
  );
}

function PersonCard({ t, lang, person }: PageProps & { person: PersonKey }) {
  const { name, summary } = t.people.list[person];
  return (
    <Link className={`card who-${person}`} href={personHref(lang, person)}>
      <Portrait t={t} person={person} />
      <div>
        <h3>{name}</h3>
        <p>{summary}</p>
        <Scores t={t} person={person} />
        <span className="more-link">{t.team.open}<Arrow /></span>
      </div>
    </Link>
  );
}

/** The three scores to show first. */
function Scores({ t, person }: { t: Content; person: PersonKey }) {
  const { ielts, sat, aptitude, gpaAverage, examTotal } = facts[person];
  const label = t.people.scores;
  const rows: [string, string | undefined, number?][] = [
    [label.ielts, ielts], [label.sat, sat, 1600], [label.aptitude, aptitude, 1200], [label.gpa, gpaAverage, 10], [label.exam, examTotal, 30],
  ];
  return <dl className="scores">{rows.filter((row) => row[1]).slice(0, 3).map(([name, score, max]) => <div key={name}><dt>{name}</dt><dd>{score}{max && <small>/{max}</small>}</dd></div>)}</dl>;
}

/** Everyone as a playing card, founders first: the picture and name on one side, what a parent asks first on the other. */
export function Records({ t, lang }: PageProps) {
  const { records } = t.people;
  return (
    <>
      <SkyHead title={t.meta.records.title} />
      <div className="tutor-room"><ul className="container tutor-deck">
        {personKeys.map((person) => {
          const { name, shortName, focus, highlights } = t.people.list[person];
          return (
            <TutorRecord key={person} person={person} page={personHref(lang, person)} name={name} openLabel={t.team.open} closeLabel={t.form.close} corner={<CardCorner name={name} />}
              front={
                <div className="tutor-front">
                  <Portrait t={t} person={person} />
                  <div className="tutor-name"><h2>{name}</h2><p>{founderKeys.includes(person) ? records.founder : records.tutor}</p></div>
                  <div className="tutor-tap"><Scores t={t} person={person} /><span className="more-link">{t.team.open}<Arrow /></span></div>
                </div>
              }
              back={
                <div className="tutor-back">
                  <div>
                    <Scores t={t} person={person} />
                    <section><h3>{records.focus}</h3><p>{focus}</p></section>
                    <section><h3>{records.highlights}</h3><ul>{highlights.map((item) => <li key={item}><Tick />{item}</li>)}</ul></section>
                  </div>
                  <span className="more-link">{t.team.open}<Arrow /></span>
                </div>
              }
              action={<RegisterButton prefill={{ tutor: person }}>{t.hero.cta}<span className="sr-only"> {t.people.registerWith} {shortName}</span></RegisterButton>}
            >
              <Resume t={t} person={person} />
            </TutorRecord>
          );
        })}
      </ul></div>
    </>
  );
}

/** One person's own page, with the same record as the card. */
export function Record({ t, lang, person }: PageProps & { person: PersonKey }) {
  const { records, registerWith, list } = t.people;
  return (
    <section className={`record who-${person}`}>
      <div className="container">
        <Link className="more-link back" href={href(lang, 'records')}><Arrow />{records.all}</Link>
        <div className="record-sheet"><Resume t={t} person={person} page /></div>
        <RegisterButton prefill={{ tutor: person }}>{t.hero.cta}<span className="sr-only"> {registerWith} {list[person].shortName}</span></RegisterButton>
      </div>
    </section>
  );
}

/** The index in the corner of a playing card: the initial of the given name, and a paper plane for a suit. */
const CardCorner = ({ name }: { name: string }) => (
  <span className="corner" aria-hidden="true">
    {name.split(' ').at(-1)?.[0]}
    <svg viewBox="0 0 32 32"><path d="M29 3 2 14l8 4z" /><path d="M29 3 12 19l1 10 5-7 6 4z" /></svg>
  </span>
);

/** The story of the two founders. Hidden for now: see lib/routes.ts. */
export function Story({ t, lang }: PageProps) {
  const { intro, chapters, meet } = t.story;
  return (
    <>
      <SkyHead title={intro.title} text={intro.text} planes />

      {(['dat', 'nguyen'] as const).map((key) => (
        <section key={key} className={`container chapter who-${key}`}>
          <figure><div>{key === 'dat' ? <Highland /> : <Stage />}</div><figcaption className="hint">{chapters[key].caption}</figcaption></figure>
          <div>
            <h2>{chapters[key].title}</h2>
            <ol className="path">{chapters[key].moments.map((item) => <li key={item.title}><strong>{item.title}</strong><p>{item.text}</p></li>)}</ol>
            <blockquote>{t.people.list[key].philosophy[key === 'dat' ? 0 : 1]}</blockquote>
          </div>
        </section>
      ))}

      <section className="meet">
        <div className="lines" aria-hidden="true">
          <svg viewBox="0 0 1200 260" preserveAspectRatio="none">
            <path className="line-dat" d="M240 0C240 150 594 90 594 260" pathLength={1} /><path className="line-nguyen" d="M960 0C960 150 606 90 606 260" pathLength={1} />
          </svg>
          {founderKeys.map((key) => <span key={key}>{t.people.list[key].name.split(' ').at(-1)}</span>)}
        </div>
        <div className="container">
          <h2>{meet.title}</h2>
          <p>{meet.text}</p>
          <ul>{meet.beliefs.map((item) => <li key={item.title}><Tick /><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul>
          <Link className="more-link" href={href(lang, 'records')}>{meet.records}<Arrow /></Link>
        </div>
      </section>
    </>
  );
}

/** The top of an inner page: a strip of the same sky. */
function SkyHead({ title, text, planes, children }: { title: string; text?: string; planes?: boolean; children?: ReactNode }) {
  return (
    <section className="sky-head morning">
      <Clouds row="far" /><Clouds row="near" />{planes && <Planes id="head" />}
      <div className="container"><h1>{title}</h1>{text && <p>{text}</p>}{children}</div>
    </section>
  );
}

function Portrait({ t, person }: { t: Content; person: PersonKey }) {
  const src = facts[person].portrait;
  if (src) return <div className="portrait"><img src={src} alt={t.people.list[person].name} width={960} height={1200} /></div>;
  return (
    <div className="portrait">
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <circle cx="200" cy="205" r="138" fill="#fff" opacity=".75" />
        <path d="M-20 330C70 350 110 300 100 250C92 206 40 214 48 256C58 306 150 290 200 236" fill="none" stroke="var(--who)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 13" />
        <path d="M250 312c-16-2-16-22 4-24 2-16 26-20 34-8 10-18 38-14 44 6 18-4 28 20 10 26zM62 128c-12-2-12-18 4-20 2-12 20-16 28-6 8-14 30-10 34 6 14-4 22 16 8 20z" fill="#fff" />
        <g transform="translate(318 118) rotate(-32) scale(.94)"><Plane who={person} /></g>
      </svg>
      <small>{t.people.placeholder}</small>
    </div>
  );
}

const Rows = ({ items }: { items: Item[] }) => <dl className="rows">{items.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>;
const Chips = ({ items }: { items: string[] }) => <ul className="chips">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
const Block = ({ title, size, children }: { title: string; size?: 'full'; children: ReactNode }) => <section className={size}><h3>{title}</h3>{children}</section>;

/** One person's record. Sections without content are left out, so a new tutor can start with only a few facts. */
function Resume({ t, person, page }: { t: Content; person: PersonKey; page?: boolean }) {
  const Name = page ? 'h1' : 'h2';
  const text = t.people.list[person];
  const h = t.people.headings;
  const { gpa, exam, aLevel, igcse, scholarships } = facts[person];
  const grades = (title: string, rows: [string, string][]) => (
    <div><h4>{title}</h4><ul className="grades">{rows.map(([subject, grade]) => <li key={subject} data-grade={grade}><strong>{grade}</strong>{subject}</li>)}</ul></div>
  );
  return (
    <article className="resume">
      <header>
        <Portrait t={t} person={person} />
        <div>
          <Name id={`profile-${person}`}>{text.name}</Name>
          <p className="role">{text.role}{text.born && <><br />{text.born}</>}</p>
          <p>{text.summary}</p>
        </div>
        <Scores t={t} person={person} />
      </header>

      <div className="resume-body">
        <Block title={h.education} size="full">
          <ol className="path">{text.education.map((item) => <li key={item.title}><strong>{item.title}</strong><p>{item.text}</p></li>)}</ol>
        </Block>
        {exam && (
          <Block title={h.exam} size="full">
            <ul className="bars">{exam.map(([subject, score]) => <li key={subject}><i style={{ height: `${Number(score) * 10}%` }}><strong>{score}</strong></i><span>{t.form.options.subject[subject]}</span></li>)}</ul>
            {gpa && <p className="years"><span>{h.gpaYears}</span>{gpa.map((value, index) => <span key={index}><strong>{value.toFixed(1)}</strong> {h.grade} {index + 10}</span>)}</p>}
          </Block>
        )}
        {(aLevel || igcse) && <Block title={h.cambridge} size="full"><div className="boards">{aLevel && grades('A-Level', aLevel)}{igcse && grades('IGCSE', igcse)}</div></Block>}
        {text.experience.length > 0 && <Block title={h.teaching} size="full"><Rows items={text.experience} /></Block>}
        {text.cases.length > 0 && (
          <Block title={h.teaching} size="full">
            <ul className="cases">
              {text.cases.map((item) => (
                <li key={item.subject}>
                  <div><h4>{item.subject}</h4><p className="hint">{item.format}, {item.duration}</p><p>{item.text}</p></div>
                  <dl className="bars">
                    {[[t.results.before, item.before], [t.results.after, item.after]].map(([label, score]) => <div key={label}><dt>{label}</dt><dd style={{ height: `${parseFloat(score) * 10}%` }}><strong>{score}</strong></dd></div>)}
                  </dl>
                </li>
              ))}
            </ul>
            <p className="hint">{t.results.scale}. {t.results.disclaimer}</p>
          </Block>
        )}
        {scholarships.length > 0 && (
          <Block title={h.scholarships}>
            <ul className="rings">{scholarships.map((item) => (
              <li key={item.school}>
                <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" /><circle cx="40" cy="40" r="34" pathLength={100} strokeDasharray={`${item.percent} 100`} /></svg>
                <strong>{item.percent}%</strong><span>{item.school}</span>
              </li>
            ))}</ul>
          </Block>
        )}
        <Block title={h.achievements}><ul className="points">{text.achievements.map((item) => <li key={item}><Tick />{item}</li>)}</ul></Block>
        <Block title={h.strengths}><Chips items={text.strengths} /><p className="hint">{h.strengthsNote}</p></Block>
        <Block title={h.skills}><Chips items={text.skills} /></Block>
        {text.volunteering.length > 0 && <Block title={h.volunteering}><Rows items={text.volunteering} /></Block>}
        {text.projects.length > 0 && <Block title={h.projects}><Rows items={text.projects} /></Block>}
        <Block title={h.philosophy} size="full">
          <figure className="tutor-quote">
            <blockquote>
              <span className="tutor-quote-mark" aria-hidden="true">“</span>
              {text.philosophy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <span className="tutor-quote-mark tutor-quote-end" aria-hidden="true">”</span>
            </blockquote>
            <figcaption>{text.name}</figcaption>
          </figure>
        </Block>
      </div>
    </article>
  );
}

export function Faq({ t }: PageProps) {
  return (
    <>
      <SkyHead title={t.faq.title} text={t.faq.text} planes />
      <div className="container faq">
        {t.faq.groups.map((group) => (
          <section key={group.title}>
            <h2>{group.title}</h2>
            <div>{group.items.map((item) => <details key={item.title} name="faq"><summary>{item.title}</summary><p>{item.text}</p></details>)}</div>
          </section>
        ))}
      </div>
    </>
  );
}

export function Legal({ title, items }: { title: string; items: Item[] }) {
  return (
    <>
      <SkyHead title={title} />
      <div className="container prose">{items.map((item) => <section key={item.title}><h2>{item.title}</h2><p>{item.text}</p></section>)}</div>
    </>
  );
}

/** Every main page ends in the evening over the same city, with the way to get in touch. */
export function Final({ t }: PageProps) {
  const text = t.final;
  return (
    <section className="final evening" id="lien-he">
      <Clouds row="far" />
      <City id="evening" />
      <Planes id="evening" />
      <div className="container">
        <h2>{text.title}</h2>
        <p>{text.text}</p>
        <RegisterButton className="button button-big">{t.hero.cta}</RegisterButton>
        {publicContacts.length > 0 && (
          <div className="direct">
            <h3>{text.direct}</h3>
            {publicContacts.map((person) => (
              <p key={person.email}>
                <strong>{person.name}</strong><br />
                {text.phone}: <a href={`tel:${person.phone}`}>{person.phone}</a>, <a href={`https://zalo.me/${person.phone}`}>Zalo</a><br />
                {text.email}: <a href={`mailto:${person.email}`}>{person.email}</a>
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function Footer({ t, lang }: PageProps) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <p className="brand">D&amp;N Academy</p>
          <p>{t.slogan}</p>
          <ul>{(['home', 'records', /* 'story', */ 'faq'] as const).map((key) => <li key={key}><Link href={href(lang, key)}>{t.nav[key]}</Link></li>)}</ul>
        </div>
        <p>{t.footer.intro} {t.footer.disclosure}</p>
        <ul>
          <li>© 2026 D&amp;N Academy</li>
          {(['privacy', 'terms'] as const).map((key) => <li key={key}><Link href={href(lang, key)}>{t.meta[key].title}</Link></li>)}
        </ul>
      </div>
    </footer>
  );
}
