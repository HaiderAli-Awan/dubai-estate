'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const interests = ['Buying', 'Renting', 'Partnership', 'Selling / Listing', 'General'];

export default function ContactForm({ defaultProperty }: { defaultProperty?: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('submitting');
    setErrors({});

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        if (json.fieldErrors) setErrors(json.fieldErrors);
        setStatus('error');
        setMessage(json.message ?? 'Something went wrong. Please try again.');
        return;
      }

      setStatus('success');
      setMessage(json.message ?? 'Thank you — our team will be in touch shortly.');
      form.reset();
    } catch {
      setStatus('error');
      setMessage('Network error. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-gold/30 bg-ink-800 p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 text-2xl text-gold">
          ✓
        </div>
        <h3 className="mt-5 font-display text-2xl text-sand-50">Message received</h3>
        <p className="mt-2 text-sm text-sand-100/60">{message}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="btn-ghost mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field =
    'w-full rounded-xl border border-sand-200/15 bg-ink-800/60 px-4 py-3 text-sm text-sand-50 placeholder:text-sand-100/30 transition-colors focus:border-gold/60 focus:outline-none';

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="eyebrow mb-2 block">
            Full name
          </label>
          <input id="name" name="name" type="text" className={field} placeholder="Your name" />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="email" className="eyebrow mb-2 block">
            Email
          </label>
          <input id="email" name="email" type="email" className={field} placeholder="you@email.com" />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="eyebrow mb-2 block">
            Phone (optional)
          </label>
          <input id="phone" name="phone" type="tel" className={field} placeholder="+971 ..." />
          {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="interest" className="eyebrow mb-2 block">
            I’m interested in
          </label>
          <select id="interest" name="interest" className={field} defaultValue="">
            <option value="" disabled>
              Select…
            </option>
            {interests.map((i) => (
              <option key={i} value={i} className="bg-ink-800">
                {i}
              </option>
            ))}
          </select>
          {errors.interest && <p className="mt-1 text-xs text-red-400">{errors.interest}</p>}
        </div>
      </div>

      {defaultProperty && (
        <input type="hidden" name="property" value={defaultProperty} />
      )}

      <div>
        <label htmlFor="message" className="eyebrow mb-2 block">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className={cn(field, 'resize-none')}
          placeholder={
            defaultProperty
              ? `I'd like more information about ${defaultProperty}…`
              : 'Tell us what you’re looking for…'
          }
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
      </div>

      {/* Honeypot — hidden from humans, catches naive bots. */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      {status === 'error' && message && (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {message}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === 'submitting' ? 'Sending…' : 'Send enquiry'}
      </button>
    </form>
  );
}
