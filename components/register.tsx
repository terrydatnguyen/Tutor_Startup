'use client';

import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode,
} from 'react';
import type { Content } from '@/content';
import {
  curricula, emptyLead, goals, grades, modes, registrants, subjects, tutors, validateLead,
  type LeadErrors, type LeadField, type LeadInput,
} from '@/lib/lead';
import { areaLabels } from '@/lib/labels';
import type { Lang } from '@/lib/routes';
import { Send } from './marks';

type Form = Content['form'];
type Prefill = Partial<LeadInput>;
type SendError = keyof Form['errors'];

const RegisterContext = createContext<(prefill?: Prefill) => void>(() => {});
const draftKey = 'dn-consultation-draft';
const optionalFields: LeadField[] = ['email', 'school', 'tutor', 'mode', 'schedule', 'goals', 'difficulty', 'note'];

/** crypto.randomUUID needs HTTPS; this also works when testing from a phone over plain http. */
function uuid() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('').replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, '$1-$2-$3-$4-$5');
}

export function RegisterButton({ children, className = 'button', prefill, plain }: { children: ReactNode; className?: string; prefill?: Prefill; plain?: boolean }) {
  const open = useContext(RegisterContext);
  return (
    <button type="button" className={className} aria-haspopup="dialog" onClick={() => open(prefill)}>
      {plain ? children : <><span>{children}</span><Send /></>}
    </button>
  );
}

export function RegisterProvider({ lang, form, areas, privacyHref, children }: { lang: Lang; form: Form; areas: string[]; privacyHref: string; children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const openedAt = useRef(0);
  const attempt = useRef({ id: '', content: '' });
  const [lead, setLead] = useState<LeadInput>(emptyLead);
  const [restored, setRestored] = useState(false);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [failure, setFailure] = useState<SendError | null>(null);
  const [status, setStatus] = useState<'editing' | 'sending' | 'saved'>('editing');
  const [showMore, setShowMore] = useState(false);
  const [website, setWebsite] = useState('');

  useEffect(() => {
    try {
      const draft = sessionStorage.getItem(draftKey);
      if (draft) setLead({ ...emptyLead, ...JSON.parse(draft) });
    } catch {
      // Storage can be blocked; the form still works without a saved draft.
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      if (lead === emptyLead) sessionStorage.removeItem(draftKey);
      else sessionStorage.setItem(draftKey, JSON.stringify(lead));
    } catch {
      // See above.
    }
  }, [lead, restored]);

  const open = useCallback((prefill?: Prefill) => {
    if (prefill) setLead((current) => ({ ...current, ...prefill }));
    if (prefill?.tutor || prefill?.mode) setShowMore(true);
    openedAt.current ||= Date.now();
    dialogRef.current?.showModal();
    titleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (status === 'saved') titleRef.current?.focus();
  }, [status]);

  function showErrors(next: LeadErrors) {
    setErrors(next);
    setFailure('validation');
    if (optionalFields.some((field) => next[field])) setShowMore(true);
    requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>('[data-invalid]')?.focus());
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (status === 'sending') return;
    const result = validateLead(lead);
    if (result.errors) return showErrors(result.errors);
    setErrors({});
    setFailure(null);
    setStatus('sending');

    // The same content keeps the same id, so retrying after a lost response cannot save it twice.
    const content = JSON.stringify(result.data);
    if (attempt.current.content !== content) attempt.current = { id: uuid(), content };
    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ lead: result.data, submissionId: attempt.current.id, elapsedMs: Date.now() - openedAt.current, website, lang }),
      });
      const reply = await response.json().catch(() => null);
      if (response.ok && reply?.ok) {
        setLead(emptyLead);
        openedAt.current = 0;
        setStatus('saved');
        return;
      }
      setStatus('editing');
      if (reply?.error === 'validation') showErrors(reply.fields);
      else setFailure(reply?.error === 'rate' || reply?.error === 'spam' ? reply.error : 'server');
    } catch {
      setStatus('editing');
      setFailure('network');
    }
  }

  const set = <K extends LeadField>(field: K, value: LeadInput[K]) => {
    setLead((current) => ({ ...current, [field]: value }));
    setErrors(({ [field]: _removed, ...rest }) => rest);
  };
  const errorProps = (field: LeadField) =>
    errors[field] ? { 'data-invalid': true, 'aria-invalid': true, 'aria-describedby': `lead-${field}-error` } : {};
  const errorText = (field: LeadField) =>
    errors[field] && <p className="field-error" id={`lead-${field}-error`}>{form.fieldErrors[errors[field]]}</p>;

  type TextField = 'name' | 'phone' | 'guardianName' | 'guardianPhone' | 'email' | 'school' | 'schedule';
  const textField = (field: TextField, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="field">
      <label htmlFor={`lead-${field}`}>{form.labels[field]}{props.required && ' *'}</label>
      <input id={`lead-${field}`} value={lead[field]} onChange={(event) => set(field, event.target.value)} {...props} {...errorProps(field)} />
      {errorText(field)}
    </div>
  );
  const areaField = (field: 'difficulty' | 'note', placeholder?: string) => (
    <div className="field wide">
      <label htmlFor={`lead-${field}`}>{form.labels[field]}</label>
      <textarea id={`lead-${field}`} rows={3} maxLength={1000} placeholder={placeholder} value={lead[field]} onChange={(event) => set(field, event.target.value)} {...errorProps(field)} />
      {errorText(field)}
    </div>
  );
  const selectField = <K extends 'grade' | 'curriculum' | 'area' | 'tutor' | 'mode'>(field: K, options: readonly LeadInput[K][], label: (value: LeadInput[K]) => string, required = false) => (
    <div className="field">
      <label htmlFor={`lead-${field}`}>{form.labels[field]}{required && ' *'}</label>
      <select id={`lead-${field}`} required={required} value={lead[field]} onChange={(event) => set(field, event.target.value as LeadInput[K])} {...errorProps(field)}>
        <option value="">{form.choose}</option>
        {options.map((option) => <option key={option} value={option}>{label(option)}</option>)}
      </select>
      {errorText(field)}
    </div>
  );
  const checkGroup = <K extends 'subjects' | 'goals'>(field: K, options: LeadInput[K][number][], label: (value: never) => string, required = false) => (
    <fieldset className="field wide" tabIndex={-1} {...errorProps(field)}>
      <legend>{form.labels[field]}{required && ' *'}</legend>
      <div className="choices">
        {options.map((option) => {
          const selected = lead[field] as string[];
          return (
            <label key={option} className="choice">
              <input
                type="checkbox"
                checked={selected.includes(option)}
                onChange={(event) => set(field, (event.target.checked ? [...selected, option] : selected.filter((item) => item !== option)) as LeadInput[K])}
              />
              <span>{label(option as never)}</span>
            </label>
          );
        })}
      </div>
      {errorText(field)}
    </fieldset>
  );

  const value = useMemo(() => open, [open]);
  const saved = status === 'saved';

  return (
    <RegisterContext value={value}>
      {children}
      <dialog
        ref={dialogRef}
        className="register"
        aria-labelledby="register-title"
        onPointerDown={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        onClose={() => {
          if (saved) setStatus('editing');
          setFailure(null);
        }}
      >
        <div className="register-panel">
          <button type="button" className="register-close" onClick={() => dialogRef.current?.close()}>{form.close}</button>
          <h2 id="register-title" ref={titleRef} tabIndex={-1}>{saved ? form.successTitle : form.title}</h2>
          {saved ? (
            <>
              <p className="register-intro">{form.successText}</p>
              <button type="button" className="button" onClick={() => dialogRef.current?.close()}>{form.close}</button>
            </>
          ) : (
            <form onSubmit={submit} noValidate>
              <p className="register-intro">{form.text}</p>
              <p className="hint">{form.requiredNote}</p>
              <div className="form-grid">
                <fieldset className="field wide" tabIndex={-1} {...errorProps('registrant')}>
                  <legend>{form.labels.registrant} *</legend>
                  <div className="choices">
                    {registrants.map((option) => (
                      <label key={option} className="choice">
                        <input type="radio" name="registrant" checked={lead.registrant === option} onChange={() => set('registrant', option)} />
                        <span>{form.options.registrant[option]}</span>
                      </label>
                    ))}
                  </div>
                  {errorText('registrant')}
                </fieldset>
                {textField('name', { required: true, autoComplete: 'name', maxLength: 100 })}
                {textField('phone', { required: true, type: 'tel', autoComplete: 'tel', placeholder: form.placeholders.phone, maxLength: 30 })}
                {lead.registrant === 'student' && (
                  <div className="guardian wide">
                    <label className="check">
                      <input type="checkbox" checked={lead.isMinor} onChange={(event) => set('isMinor', event.target.checked)} />
                      <span>{form.labels.isMinor}</span>
                    </label>
                    {lead.isMinor && (
                      <div className="form-grid">
                        <p className="hint wide">{form.guardianNote}</p>
                        {textField('guardianName', { required: true, maxLength: 100 })}
                        {textField('guardianPhone', { required: true, type: 'tel', maxLength: 30 })}
                        <div className="wide">
                          <label className="check">
                            <input type="checkbox" checked={lead.guardianPermission} onChange={(event) => set('guardianPermission', event.target.checked)} {...errorProps('guardianPermission')} />
                            <span>{form.labels.guardianPermission} *</span>
                          </label>
                          {errorText('guardianPermission')}
                        </div>
                      </div>
                    )}
                  </div>
                )}
                {selectField('grade', grades, (option) => (option === 'other' ? form.grade.other : `${form.grade.prefix} ${option}`), true)}
                {selectField('curriculum', curricula, (option) => (option ? form.options.curriculum[option] : ''), true)}
                {selectField('area', [...areaLabels, form.otherArea], (option) => areas[areaLabels.indexOf(option)] ?? option)}
                {checkGroup('subjects', [...subjects], (option) => form.options.subject[option], true)}
              </div>

              <details className="more" open={showMore} onToggle={(event) => setShowMore(event.currentTarget.open)}>
                <summary>{form.more}</summary>
                <div className="form-grid">
                  {selectField('tutor', tutors, (option) => (option ? form.options.tutor[option] : ''))}
                  {selectField('mode', modes, (option) => (option ? form.options.mode[option] : ''))}
                  {textField('school', { maxLength: 150 })}
                  {textField('email', { type: 'email', autoComplete: 'email', maxLength: 254 })}
                  <div className="wide">{textField('schedule', { maxLength: 200, placeholder: form.placeholders.schedule })}</div>
                  {checkGroup('goals', [...goals], (option) => form.options.goal[option])}
                  {areaField('difficulty', form.placeholders.difficulty)}
                  {areaField('note')}
                </div>
              </details>

              <div className="trap" aria-hidden="true">
                <label>{form.honeypot}<input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></label>
              </div>

              <div className="consent">
                <label className="check">
                  <input type="checkbox" checked={lead.consent} onChange={(event) => set('consent', event.target.checked)} {...errorProps('consent')} />
                  <span>{form.consent[0]} <a href={privacyHref} target="_blank">{form.consent[1]}</a>. *</span>
                </label>
                {errorText('consent')}
              </div>

              <div role="alert">{failure && <p className="form-failure">{form.errors[failure]}</p>}</div>
              <button type="submit" className="button" disabled={status === 'sending'}>
                {status === 'sending' ? form.sending : form.submit}
              </button>
            </form>
          )}
        </div>
      </dialog>
    </RegisterContext>
  );
}
