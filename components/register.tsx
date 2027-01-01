'use client';

import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode,
} from 'react';
import type { Content } from '@/content';
import {
  curricula, emptyLead, grades, subjects, tutors, validateLead,
  type LeadErrors, type LeadField, type LeadInput,
} from '@/lib/lead';
import type { Lang } from '@/lib/routes';
import { Send } from './marks';
import { MultiSelect } from './multi-select';

type Form = Content['form'];
type Prefill = Partial<LeadInput>;
type SendError = keyof Form['errors'];

const RegisterContext = createContext<(prefill?: Prefill) => void>(() => {});
const draftKey = 'dn-trial-draft';
/** Everything else is asked when we call back. */
const optionalFields: LeadField[] = ['tutor', 'curriculum', 'note'];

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

export function RegisterProvider({ lang, form, privacyHref, children }: { lang: Lang; form: Form; privacyHref: string; children: ReactNode }) {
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

  const textField = (field: 'name' | 'phone', props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <div className="field">
      <label htmlFor={`lead-${field}`}>{form.labels[field]}</label>
      <input id={`lead-${field}`} required value={lead[field]} onChange={(event) => set(field, event.target.value)} {...props} {...errorProps(field)} />
      {errorText(field)}
    </div>
  );
  const selectField = <K extends 'grade' | 'curriculum' | 'tutor'>(field: K, options: readonly LeadInput[K][], label: (value: LeadInput[K]) => string, required = false) => (
    <div className="field">
      <label htmlFor={`lead-${field}`}>{form.labels[field]}</label>
      <select id={`lead-${field}`} required={required} value={lead[field]} onChange={(event) => set(field, event.target.value as LeadInput[K])} {...errorProps(field)}>
        <option value="">{form.choose}</option>
        {options.map((option) => <option key={option} value={option}>{label(option)}</option>)}
      </select>
      {errorText(field)}
    </div>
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
              <div className="form-grid">
                {textField('name', { autoComplete: 'name', maxLength: 100 })}
                {textField('phone', { type: 'tel', autoComplete: 'tel', placeholder: form.placeholders.phone, maxLength: 30 })}
                {selectField('grade', grades, (option) => (option === 'other' ? form.grade.other : `${form.grade.prefix} ${option}`), true)}
                <div className="field">
                  <span className="label" id="lead-subjects-label">{form.labels.subjects}</span>
                  <MultiSelect
                    id="lead-subjects"
                    labelId="lead-subjects-label"
                    placeholder={form.chooseMany}
                    done={form.done}
                    options={subjects.map((subject) => ({ value: subject, label: form.options.subject[subject] }))}
                    value={lead.subjects}
                    onChange={(next) => set('subjects', next)}
                    errorId={errors.subjects && 'lead-subjects-error'}
                  />
                  {errorText('subjects')}
                </div>
              </div>

              <details className="more" open={showMore} onToggle={(event) => setShowMore(event.currentTarget.open)}>
                <summary><span>{form.more}</span>{lead.tutor && !showMore && <small>{form.labels.tutor}: {form.options.tutor[lead.tutor]}</small>}</summary>
                <div className="form-grid">
                  {selectField('tutor', tutors, (option) => (option ? form.options.tutor[option] : ''))}
                  {selectField('curriculum', curricula, (option) => (option ? form.options.curriculum[option] : ''))}
                  <div className="field wide">
                    <label htmlFor="lead-note">{form.labels.note}</label>
                    <textarea id="lead-note" rows={2} maxLength={1000} placeholder={form.placeholders.note} value={lead.note} onChange={(event) => set('note', event.target.value)} {...errorProps('note')} />
                    {errorText('note')}
                  </div>
                </div>
              </details>

              <div className="trap" aria-hidden="true">
                <label>{form.honeypot}<input name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} /></label>
              </div>

              <div className="consent">
                <label className="check">
                  <input type="checkbox" checked={lead.consent} onChange={(event) => set('consent', event.target.checked)} {...errorProps('consent')} />
                  <span>{form.consent[0]} <a href={privacyHref} target="_blank">{form.consent[1]}</a>. {form.consent[2]}</span>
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
