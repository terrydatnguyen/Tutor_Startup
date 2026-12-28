'use client';

import { useState } from 'react';
import type { Content } from '@/content';
import { offerings, type SubjectKey } from '@/content/facts';
import { curricula, modes, type Mode } from '@/lib/lead';
import { RegisterButton } from './register';

const noFilters = { curriculum: '', level: '', subject: '', tutor: '' };
const subjectKeys = [...new Set(offerings.map((offering) => offering.subject))];

export function Explorer({ text, options }: { text: Content['explorer']; options: Content['form']['options'] }) {
  const [filters, setFilters] = useState(noFilters);
  const [mode, setMode] = useState<Mode | ''>('');
  const matches = offerings.filter((offering) =>
    (!filters.curriculum || offering.curriculum === filters.curriculum) &&
    (!filters.level || (offering.levels as string[]).includes(filters.level)) &&
    (!filters.subject || offering.subject === filters.subject) &&
    (!filters.tutor || offering.tutor === filters.tutor));
  const shown = subjectKeys.filter((key) => matches.some((offering) => offering.subject === key));

  const filter = (field: keyof typeof noFilters, choices: [string, string][]) => (
    <div className="field">
      <label htmlFor={`filter-${field}`}>{text.filters[field]}</label>
      <select id={`filter-${field}`} value={filters[field]} onChange={(event) => setFilters({ ...filters, [field]: event.target.value })}>
        <option value="">{text.all}</option>
        {choices.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select>
    </div>
  );
  const tutorName = (tutor: (typeof offerings)[number]['tutor']) => (tutor === 'advise' ? text.tutorAdvise : options.tutor[tutor]);

  return (
    <div className="explorer">
      <div className="filters">
        {filter('curriculum', curricula.filter((key) => offerings.some((offering) => offering.curriculum === key)).map((key) => [key, options.curriculum[key]]))}
        {filter('level', Object.entries(text.levels))}
        {filter('subject', subjectKeys.map((key) => [key, options.subject[key]]))}
        {filter('tutor', [['dat', options.tutor.dat], ['nguyen', options.tutor.nguyen]])}
        <div className="field">
          <label htmlFor="filter-mode">{text.filters.mode}</label>
          <select id="filter-mode" value={mode} onChange={(event) => setMode(event.target.value as Mode | '')}>
            <option value="">{text.all}</option>
            {modes.map((key) => <option key={key} value={key}>{options.mode[key]}</option>)}
          </select>
        </div>
      </div>
      <p className="hint">{text.modeNote}</p>
      <p className="explorer-count" aria-live="polite">
        <strong>{shown.length}</strong> {text.count}
        {matches.length < offerings.length && <button type="button" className="link" onClick={() => setFilters(noFilters)}>{text.reset}</button>}
      </p>
      {shown.length === 0 && <p>{text.empty}</p>}
      {shown.map((key: SubjectKey) => (
        <article key={key} className="subject">
          <div className="subject-about">
            <h3>{options.subject[key]}</h3>
            <h4>{text.objectives}</h4>
            <p>{text.subjects[key].objectives}</p>
            <h4>{text.approach}</h4>
            <p>{text.subjects[key].approach}</p>
          </div>
          <ul>
            {matches.filter((offering) => offering.subject === key).map((offering) => (
              <li key={offering.curriculum}>
                <div>
                  <strong>{options.curriculum[offering.curriculum]}</strong>
                  <span>{offering.levels.map((level) => text.levels[level]).join(', ')}</span>
                </div>
                <div>
                  <span>{text.columns.tutor}</span>
                  <strong>{tutorName(offering.tutor)}</strong>
                </div>
                <RegisterButton
                  className="button outline small"
                  prefill={{ subjects: [key], curriculum: offering.curriculum, tutor: offering.tutor, ...(mode && { mode }) }}
                >
                  {text.cta}<span className="sr-only"> {options.subject[key]}, {options.curriculum[offering.curriculum]}</span>
                </RegisterButton>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
