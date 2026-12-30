import type { ReactNode } from 'react';
import type { Content } from '@/content';
import { personKeys } from '@/content/facts';
import type { Subject } from '@/lib/lead';
import { Arrow } from './marks';
import { RegisterButton } from './register';

const green = '#2f9a7f', deep = '#0f322e', sun = '#ffcb45', coral = '#f0694a', paper = '#ffffff';
const line = { fill: 'none', stroke: deep, strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

/** One small drawing for each subject, on a 72 by 72 board. */
const drawings: Partial<Record<Subject, ReactNode>> = {
  math: (
    <>
      <path d="M10 62V14l48 48z" fill={sun} /><path d="M20 52V38l14 14z" fill={paper} />
      <path d="M10 24h5M10 33h5M10 42h5M10 51h5" {...line} strokeWidth="2.5" />
      <circle cx="51" cy="21" r="12" fill={green} /><path d="M51 15v12M45 21h12" {...line} stroke={paper} />
    </>
  ),
  physics: (
    <>
      <path d="M8 12h56" {...line} strokeWidth="5" /><path d="M29 12v32M41 12v32M53 12v32M17 12 6 40" {...line} strokeWidth="2" />
      <circle cx="6.500" cy="44" r="6.500" fill={coral} /><circle cx="29" cy="50" r="6.500" fill={green} /><circle cx="41" cy="50" r="6.500" fill={green} /><circle cx="53" cy="50" r="6.500" fill={sun} />
      <path d="M20 64h42" {...line} strokeWidth="2.500" opacity=".35" />
    </>
  ),
  chemistry: (
    <>
      <path d="M28 8v20L10 58c-2 4 0 7 4 7h44c4 0 6-3 4-7L44 28V8z" fill={paper} />
      <path d="M20 41 10 58c-2 4 0 7 4 7h44c4 0 6-3 4-7L52 41c-10 5-20-5-32 0z" fill={green} />
      <circle cx="27" cy="54" r="4" fill={sun} /><circle cx="41" cy="50" r="3" fill={paper} /><circle cx="47" cy="58" r="2.500" fill={sun} /><circle cx="37" cy="20" r="2.500" fill={green} />
      <path d="M28 8v20L10 58c-2 4 0 7 4 7h44c4 0 6-3 4-7L44 28V8M23 8h26" {...line} />
    </>
  ),
  english: (
    <>
      <path d="M8 10h38a5 5 0 0 1 5 5v20a5 5 0 0 1-5 5H24L13 50V40H8a5 5 0 0 1-5-5V15a5 5 0 0 1 5-5z" fill={green} />
      <path d="M32 30h32a5 5 0 0 1 5 5v17a5 5 0 0 1-5 5h-3v9l-10-9H32a5 5 0 0 1-5-5V35a5 5 0 0 1 5-5z" fill={sun} />
      <path d="M12 26 18 17l6 9M14 24h8" {...line} stroke={paper} /><path d="M38 40h20M38 48h13" {...line} />
    </>
  ),
  biology: (
    <>
      <path d="M36 66V30" {...line} strokeWidth="4" /><path d="M36 44C14 44 8 30 8 18c18-2 28 8 28 26z" fill={green} /><path d="M36 34c0-18 10-27 28-26 0 16-8 26-28 26z" fill={sun} />
      <path d="M36 44 19 27M36 34 53 17" {...line} strokeWidth="2.500" /><path d="M20 66h32" {...line} strokeWidth="4" />
    </>
  ),
  'computer-science': (
    <>
      <rect x="5" y="9" width="62" height="42" rx="6" fill={deep} /><rect x="11" y="15" width="50" height="30" rx="2" fill={green} />
      <path d="M36 51v10M22 63h28" {...line} strokeWidth="4" /><path d="M18 23h16M18 30h10M18 37h20" {...line} stroke={paper} /><path d="m44 25 13 5-6 2-2 6z" fill={sun} />
    </>
  ),
  programming: (
    <>
      <rect x="5" y="9" width="62" height="54" rx="7" fill={sun} /><path d="M5 23v33a7 7 0 0 0 7 7h48a7 7 0 0 0 7-7V23z" fill={deep} />
      <circle cx="14" cy="16" r="2.500" fill={deep} /><circle cx="22" cy="16" r="2.500" fill={deep} /><path d="M25 34 15 43l10 9M47 34l10 9-10 9" {...line} stroke={paper} strokeWidth="4" /><path d="m40 32-8 22" {...line} stroke={sun} strokeWidth="4" />
    </>
  ),
  logic: (
    <>
      <path d="M36 6 62 20 36 34 10 20z" fill={sun} /><path d="M10 20v30l26 15V34z" fill={green} /><path d="M62 20v30L36 65V34z" fill={deep} />
      <path d="m23 13 26 14M49 13 23 27M23 27v30.500M49 27v30.500M10 35l26 15 26-15" {...line} stroke={paper} strokeWidth="2.500" />
    </>
  ),
  business: (
    <>
      <path d="M8 44h13v20H8z" fill={sun} /><path d="M28 33h13v31H28z" fill={green} /><path d="M48 22h13v42H48z" fill={deep} />
      <path d="M8 30 26 17l10 6L56 8M46 7l11 0-1 11" {...line} stroke={coral} strokeWidth="4" />
    </>
  ),
};

/** Each tile shows the available curricula and opens the form with that subject chosen. */
export function Subjects({ t }: { t: Content }) {
  const { title, note, order } = t.subjects;
  return (
    <section className="container subjects">
      <h2>{title}</h2>
      <ul>
        {order.map((subject) => {
          const offerings = personKeys.flatMap((tutor) => {
            const curriculum = t.people.list[tutor].teaches[subject];
            return curriculum ? [{ tutor, curriculum }] : [];
          });
          const curricula = [...new Set(offerings.map(({ curriculum }) => curriculum))];
          return (
            <li key={subject}>
              <RegisterButton plain className="subject" prefill={{ subjects: [subject], ...(offerings.length === 1 && { tutor: offerings[0].tutor }) }}>
                <svg viewBox="0 0 72 72" aria-hidden="true">{drawings[subject]}</svg>
                <span>
                  <strong>{t.form.options.subject[subject]}<Arrow /></strong>
                  {curricula.map((curriculum) => <span className="subject-curriculum" key={curriculum}>{curriculum}</span>)}
                </span>
              </RegisterButton>
            </li>
          );
        })}
      </ul>
      <p className="hint">{note}</p>
    </section>
  );
}
