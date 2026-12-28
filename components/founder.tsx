import { cambridge, founderFacts, type FounderKey } from '@/content/facts';
import { RegisterButton } from './register';
import { CaseStudies, Portrait, type SectionProps } from './sections';

function GpaChart({ values, average, label, gradeWord, averageWord }: { values: number[]; average: string; label: string; gradeWord: string; averageWord: string }) {
  const x = (index: number) => 70 + index * 150;
  const y = (value: number) => 180 - (value - 9) * 150;
  return (
    <figure className="gpa">
      <svg viewBox="0 0 440 220" role="img" aria-label={`${label}: ${values.map((value, index) => `${gradeWord} ${index + 10} ${value.toFixed(1)}`).join(', ')}`}>
        {[9, 9.5, 10].map((tick) => (
          <g key={tick}><path className="gpa-grid" d={`M40 ${y(tick)}H430`} /><text x="0" y={y(tick) + 5}>{tick.toFixed(1)}</text></g>
        ))}
        <polyline points={values.map((value, index) => `${x(index)},${y(value)}`).join(' ')} />
        {values.map((value, index) => (
          <g key={index}>
            <circle cx={x(index)} cy={y(value)} r="6" />
            <text className="gpa-value" x={x(index)} y={y(value) - 16}>{value.toFixed(1)}</text>
            <text className="gpa-grade" x={x(index)} y="212">{gradeWord} {index + 10}</text>
          </g>
        ))}
      </svg>
      <p><strong>{average}</strong> {averageWord}</p>
    </figure>
  );
}

export function FounderProfile({ t, founder }: SectionProps & { founder: FounderKey }) {
  const text = t.founders[founder];
  const h = t.founders.headings;
  const facts = founderFacts[founder];
  const list = (items: { title: string; text: string }[]) => (
    <dl className="ruled">{items.map((item) => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
  );
  const grades = (title: string, rows: string[][]) => (
    <div>
      <h3>{title}</h3>
      <ul className="grades">{rows.map(([subject, grade]) => <li key={subject}><strong>{grade}</strong><span>{subject}</span></li>)}</ul>
    </div>
  );

  return (
    <article className={`profile profile-${founder}`}>
      <header className="section page-top">
        <div className="container profile-head">
          <Portrait t={t} founder={founder} large />
          <div>
            <h1 className="title">{text.name}</h1>
            <p className="role">{text.role}{text.born && `. ${text.born}.`}</p>
            <p className="lead">{text.summary}</p>
            <RegisterButton prefill={{ tutor: founder }}>{t.founders.registerWith} {text.shortName}</RegisterButton>
          </div>
        </div>
      </header>

      <section className="section white">
        <div className="container">
          <h2 className="title">{h.record}</h2>
          <div className="record">
            <div>
              <h3>{h.scholarships}</h3>
              <ul className="scholarships">{facts.scholarships.map((item) => <li key={item.school}><strong>{item.percent}%</strong><span>{item.school}</span></li>)}</ul>
            </div>
            <div>
              <h3>{h.gpa}</h3>
              <GpaChart values={facts.gpa} average={facts.gpaAverage} label={h.gpa} gradeWord={h.grade} averageWord={t.ui.average.toLowerCase()} />
              <p className="hint">{h.gpaNote}</p>
            </div>
            <div>
              <h3>{h.exam}</h3>
              <table>
                <tbody>{facts.exam.map(([subject, score]) => <tr key={subject}><th scope="row">{t.form.options.subject[subject]}</th><td>{score}</td></tr>)}</tbody>
                <tfoot><tr><th scope="row">{h.total}</th><td>{facts.examTotal}/30</td></tr></tfoot>
              </table>
            </div>
            <div>
              <h3>{h.achievements}</h3>
              <ul className="points single">{text.achievements.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {founder === 'nguyen' && (
        <section className="section navy">
          <div className="container">
            <h2 className="title">{h.cambridge}</h2>
            <div className="cambridge">
              {grades('Cambridge IGCSE', cambridge.igcse)}
              {grades('Cambridge A-Level', cambridge.aLevel)}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container split">
          <h2 className="title">{h.philosophy}</h2>
          <blockquote>{text.philosophy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</blockquote>
        </div>
      </section>

      <section className="section white">
        <div className="container split"><h2 className="title">{h.education}</h2>{list(text.education)}</div>
      </section>

      {founder === 'dat' && (
        <section className="section">
          <div className="container">
            <h2 className="title">{h.teaching}</h2>
            <CaseStudies t={t} />
            <p className="note">{t.results.disclaimer}</p>
          </div>
        </section>
      )}
      {text.volunteering.length > 0 && (
        <section className="section white">
          <div className="container split"><h2 className="title">{h.volunteering}</h2>{list(text.volunteering)}</div>
        </section>
      )}
      {text.projects.length > 0 && (
        <section className="section">
          <div className="container split"><h2 className="title">{h.projects}</h2>{list(text.projects)}</div>
        </section>
      )}

      <section className={founder === 'dat' ? 'section white' : 'section'}>
        <div className="container split even">
          <div>
            <h2 className="title">{h.strengths}</h2>
            <ul className="points">{text.strengths.map((item) => <li key={item}>{item}</li>)}</ul>
            <p className="hint">{h.strengthsNote}</p>
          </div>
          <div>
            <h2 className="title">{h.skills}</h2>
            <ul className="points">{text.skills.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </div>
      </section>
    </article>
  );
}
