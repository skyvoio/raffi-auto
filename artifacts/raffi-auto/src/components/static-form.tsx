import { useState, type FormEvent, type ReactNode } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Loader2, Mail, Phone } from 'lucide-react';
import { BIZ, formEndpoint } from '@/lib/site';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured';

export interface FieldDef {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'number';
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  options?: string[];
  span?: 1 | 2;
  pattern?: string;
  min?: number;
  max?: number;
  hint?: string;
}

const MAX_FILES = 5;
const MAX_FILE_MB = 10;
const MAX_TOTAL_MB = 25;
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'];

export function validatePhotos(files: FileList | null): string | null {
  if (!files || files.length === 0) return null;
  if (files.length > MAX_FILES) return `Please attach up to ${MAX_FILES} photos.`;
  let total = 0;
  for (const f of Array.from(files)) {
    const okType = OK_TYPES.includes(f.type) || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name);
    if (!okType) return `"${f.name}" isn't a supported photo. Use JPG, PNG, WEBP or HEIC.`;
    if (f.size > MAX_FILE_MB * 1024 * 1024) return `"${f.name}" is larger than ${MAX_FILE_MB} MB.`;
    total += f.size;
  }
  if (total > MAX_TOTAL_MB * 1024 * 1024) return `Photos total more than ${MAX_TOTAL_MB} MB. Please send fewer or smaller images.`;
  return null;
}

export function StaticForm({
  formKey,
  fields,
  subject,
  submitLabel,
  photos = false,
  successTitle,
  children,
}: {
  formKey: 'estimate' | 'contact' | 'feedback';
  fields: FieldDef[];
  subject: string;
  submitLabel: string;
  photos?: boolean;
  successTitle: string;
  children?: ReactNode;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [mailto, setMailto] = useState('');
  const endpoint = formEndpoint(formKey);

  function check(form: HTMLFormElement) {
    const errs: Record<string, string> = {};
    for (const f of fields) {
      const el = form.elements.namedItem(f.name) as HTMLInputElement | null;
      if (!el) continue;
      el.value = el.value.trim() === '' ? '' : el.value;
      if (!el.checkValidity()) {
        if (el.validity.valueMissing) errs[f.name] = `${f.label} is required.`;
        else if (el.validity.typeMismatch && f.type === 'email') errs[f.name] = 'Enter a valid email, like name@example.com.';
        else if (el.validity.patternMismatch && f.type === 'tel') errs[f.name] = 'Enter a 10-digit phone number, like 905-555-0123.';
        else if (el.validity.rangeUnderflow || el.validity.rangeOverflow) errs[f.name] = `Enter a year between ${f.min} and ${f.max}.`;
        else errs[f.name] = el.validationMessage;
      }
    }
    if (photos) {
      const fileEl = form.elements.namedItem('photos') as HTMLInputElement | null;
      const pe = validatePhotos(fileEl?.files ?? null);
      if (pe) errs.photos = pe;
    }
    return errs;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const errs = check(form);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    const data = new FormData(form);
    if ((data.get('_gotcha') as string)?.length) return; // honeypot

    if (!endpoint) {
      const body = fields.map((f) => `${f.label}: ${data.get(f.name) ?? ''}`).join('\n');
      setMailto(`mailto:${BIZ.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
      setStatus('unconfigured');
      return;
    }

    setStatus('sending');
    setMessage('');
    try {
      const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!res.ok) {
        let detail = '';
        try {
          const j = await res.json();
          detail = j?.errors?.map((x: { message: string }) => x.message).join(' ') || j?.message || '';
        } catch { /* ignore */ }
        throw new Error(detail || `The form service responded with ${res.status}.`);
      }
      const j = await res.json().catch(() => ({}));
      if (j && j.success === false) throw new Error(j.message || 'The form service did not accept the message.');
      form.reset();
      setStatus('sent');
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Network error.');
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" aria-live="polite" className="border border-[#1E262E] bg-[#FBF9F4] p-8 md:p-12 rise" data-testid="status-form-sent">
        <CheckCircle2 className="h-10 w-10 text-[var(--signal)]" aria-hidden />
        <h3 className="mt-6 font-display text-3xl font-black">{successTitle}</h3>
        <p className="mt-4 max-w-md text-[#38434F]">
          It reached us. Raffi or someone from the family will get back to you. If it's urgent, call{' '}
          <a className="font-semibold underline decoration-[var(--signal)]" href={BIZ.tel}>{BIZ.phone}</a>.
        </p>
        <button type="button" className="btn btn-ghost-dark mt-8" onClick={() => setStatus('idle')} data-testid="button-form-again">Send another</button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="relative" aria-describedby={!endpoint ? `${formKey}-notice` : undefined} data-testid={`form-${formKey}`}>
      {!endpoint && (
        <div id={`${formKey}-notice`} className="mb-8 flex gap-3 border-l-4 border-[var(--signal)] bg-[#EAE5DA] p-4 text-sm text-[#2B3540]">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--signal-ink)]" aria-hidden />
          <p>
            Online sending isn't switched on yet, so this form can't deliver messages. Please call{' '}
            <a className="font-semibold underline" href={BIZ.tel}>{BIZ.phone}</a> or email{' '}
            <a className="font-semibold underline" href={`mailto:${BIZ.email}`}>{BIZ.email}</a>.
          </p>
        </div>
      )}
      <input type="hidden" name="_subject" value={subject} />
      <div aria-hidden className="absolute -left-[9999px]"><label>Leave empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="grid gap-6 md:grid-cols-2">
        {fields.map((f) => {
          const id = `${formKey}-${f.name}`;
          const err = errors[f.name];
          const common = {
            id,
            name: f.name,
            required: f.required,
            placeholder: f.placeholder,
            autoComplete: f.autoComplete,
            'aria-invalid': err ? true : undefined,
            'aria-describedby': err ? `${id}-err` : f.hint ? `${id}-hint` : undefined,
            'data-testid': `input-${formKey}-${f.name}`,
            onChange: () => err && setErrors((p) => { const n = { ...p }; delete n[f.name]; return n; }),
          };
          return (
            <div key={f.name} className={`field ${f.span === 2 || f.type === 'textarea' ? 'md:col-span-2' : ''}`}>
              <label htmlFor={id}>{f.label}{f.required ? <span className="text-[var(--signal)]"> *</span> : <span className="normal-case tracking-normal opacity-60"> (optional)</span>}</label>
              {f.type === 'textarea' ? (
                <textarea rows={5} {...common} />
              ) : f.type === 'select' ? (
                <select {...common} defaultValue="">
                  <option value="" disabled>Select one</option>
                  {f.options?.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input type={f.type ?? 'text'} pattern={f.pattern} min={f.min} max={f.max} inputMode={f.type === 'tel' ? 'tel' : f.type === 'number' ? 'numeric' : undefined} {...common} />
              )}
              {f.hint && !err && <p id={`${id}-hint`} className="mt-2 text-xs text-[#38434F]/80">{f.hint}</p>}
              {err && <p id={`${id}-err`} className="err">{err}</p>}
            </div>
          );
        })}
        {photos && (
          <div className="field md:col-span-2">
            <label htmlFor={`${formKey}-photos`}>Photos of the damage <span className="normal-case tracking-normal opacity-60">(optional)</span></label>
            <input
              id={`${formKey}-photos`}
              type="file"
              name="photos"
              multiple
              accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif"
              aria-invalid={errors.photos ? true : undefined}
              aria-describedby={`${formKey}-photos-hint`}
              className="file:mr-4 file:border-0 file:bg-[#1E262E] file:px-4 file:py-2 file:text-[#F4F1EA]"
              data-testid="input-estimate-photos"
              onChange={(e) => setErrors((p) => { const n = { ...p }; const v = validatePhotos(e.target.files); if (v) n.photos = v; else delete n.photos; return n; })}
            />
            <p id={`${formKey}-photos-hint`} className="mt-2 text-xs text-[#38434F]/80">Up to {MAX_FILES} photos, JPG/PNG/WEBP/HEIC, {MAX_FILE_MB} MB each. Wide shot plus a close-up works best.</p>
            {errors.photos && <p className="err">{errors.photos}</p>}
          </div>
        )}
      </div>
      {children}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === 'sending'} className="btn btn-signal disabled:opacity-60" data-testid={`button-submit-${formKey}`}>
          {status === 'sending' ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending</> : <>{submitLabel} <ArrowRight className="h-4 w-4" /></>}
        </button>
        <a href={BIZ.tel} className="inline-flex items-center gap-2 text-sm font-medium text-[#38434F] hover:text-[var(--signal-ink)]"><Phone className="h-4 w-4" /> Or call {BIZ.phone}</a>
      </div>
      <div aria-live="assertive" className="mt-6">
        {status === 'error' && (
          <div role="alert" className="border-l-4 border-[#B4231A] bg-[#FBF9F4] p-4 text-sm" data-testid="status-form-error">
            <p className="font-semibold">Your message was not sent.</p>
            <p className="mt-1 text-[#38434F]">{message} Please try again, or call {BIZ.phone} / email {BIZ.email}.</p>
          </div>
        )}
        {status === 'unconfigured' && (
          <div role="alert" className="border-l-4 border-[var(--signal)] bg-[#FBF9F4] p-4 text-sm" data-testid="status-form-unconfigured">
            <p className="font-semibold">Not sent. Online forms aren't connected yet.</p>
            <p className="mt-1 text-[#38434F]">Your details are still on this page. Reach Raffi directly:</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a href={BIZ.tel} className="btn btn-ghost-dark !py-2"><Phone className="h-4 w-4" /> {BIZ.phone}</a>
              <a href={mailto} className="btn btn-ghost-dark !py-2"><Mail className="h-4 w-4" /> Open in my email app</a>
            </div>
            {photos && <p className="mt-3 text-xs text-[#38434F]">Attach your photos in the email.</p>}
          </div>
        )}
      </div>
    </form>
  );
}
