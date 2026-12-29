'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { contactApi } from '@/lib/api';
import { CONTACT_FAQ } from './contactFaq';

/*
 * Contact page body, built from the redesign mockup (canvas board "Contact") on the .mk styles
 * in app/marketing.css. The form sends to the real contact endpoint, as before.
 */

const SUBJECTS = ['General question', 'Agency plan question', 'Bug report', 'Partnership', 'Other'];
const EMPTY = { name: '', email: '', subject: SUBJECTS[0], message: '' };
type Field = 'name' | 'email' | 'message';

function validate(form: typeof EMPTY): Partial<Record<Field, string>> {
  const errors: Partial<Record<Field, string>> = {};
  if (!form.name.trim()) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter an email address we can reply to, like you@agency.com.';
  if (!form.message.trim()) errors.message = 'Write a message so we know how to help.';
  return errors;
}

export default function ContactBody() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState('');

  function change(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    setErrors(er => ({ ...er, [e.target.name]: undefined }));
  }

  async function send(e: FormEvent) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSending(true);
    setFailure('');
    try {
      await contactApi.submit(form);
      setForm(EMPTY);
      setSent(true);
    } catch (err: any) {
      setFailure(err.response?.data?.message ?? "Your message didn't send. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  const fieldProps = (name: Field) => ({
    name,
    value: form[name],
    onChange: change,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });
  const fieldError = (name: Field) =>
    errors[name] ? (
      <span id={`${name}-error`} className="sm" style={{ color: 'var(--bd)' }}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <>
      <section className="w g" style={{ paddingTop: '56px', paddingBottom: '96px', alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '460px' }}>
          <h1 className="s">Get in touch</h1>
          <p className="ld">Questions about the product, your account or the Agency plan. We usually reply within one business day.</p>
        </div>
        <div className="cd" style={{ padding: '32px' }}>
          {sent ? (
            <div role="status" style={{ display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'flex-start' }}>
              <h2 style={{ fontSize: '24px', lineHeight: '30px' }}>Message sent</h2>
              <p className="mu">Thanks. We&apos;ll reply by email, usually within one business day.</p>
              <button className="b" type="button" onClick={() => setSent(false)}>
                Send another
              </button>
            </div>
          ) : (
            <form onSubmit={send} noValidate style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="cn" style={{ fontWeight: 600 }}>
                  Name
                </label>
                <input className="f" id="cn" type="text" autoComplete="name" {...fieldProps('name')} />
                {fieldError('name')}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="ce" style={{ fontWeight: 600 }}>
                  Email
                </label>
                <input className="f" id="ce" type="email" autoComplete="email" {...fieldProps('email')} />
                {fieldError('email')}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="cs" style={{ fontWeight: 600 }}>
                  Subject
                </label>
                <select className="f" id="cs" name="subject" value={form.subject} onChange={change}>
                  {SUBJECTS.map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label htmlFor="cm" style={{ fontWeight: 600 }}>
                  Message
                </label>
                <textarea className="f" id="cm" rows={5} style={{ height: '148px', paddingTop: '12px', resize: 'vertical' }} {...fieldProps('message')} />
                {fieldError('message')}
              </div>
              {failure && (
                <span className="sm" role="alert" style={{ color: 'var(--bd)' }}>
                  {failure}
                </span>
              )}
              <button className="b p" type="submit" disabled={sending} style={{ alignSelf: 'flex-start' }}>
                {sending ? 'Sending...' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </section>
      <section style={{ background: 'var(--sk)' }}>
        <div className="w sec g">
          <h2>Questions</h2>
          <div style={{ borderBottom: '1px solid var(--ln)' }}>
            {CONTACT_FAQ.map((item, i) => (
              <details key={item.question} open={i === 0} style={{ borderTop: '1px solid var(--ln)' }}>
                <summary className="q">{item.question}</summary>
                <p className="mu" style={{ paddingBottom: '24px' }}>
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
