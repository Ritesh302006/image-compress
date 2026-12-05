import React, { useState } from 'react';
import { CheckCircle2, Mail, MessageSquare, Send } from 'lucide-react';
import { SEO } from '../components/SEO';
import { siteConfig } from '../config/site';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Feedback');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoSubject = `[Convertly Tool] ${subject} — ${name.trim()}`;
    const mailtoBody = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    window.location.href = `mailto:${encodeURIComponent(
      siteConfig.contactEmail
    )}?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`;
    setSubmitted(true);
  };

  return (
    <>
      <SEO
        title="Contact Us – Convertly Tool"
        description="Get in touch with Convertly Tool for support, bug reports, feature requests, or compliance inquiries."
        canonicalPath="/contact"
      />

      <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <header>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Contact Convertly Tool
          </h1>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Have a question, found a bug with a specific file, or want to suggest a new free utility?
            We welcome feedback from users everywhere.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-5">
          <div className="space-y-4 md:col-span-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Direct Email</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Reach us anytime at:
              </p>
              <a
                href={`mailto:${siteConfig.contactEmail}`}
                className="mt-1.5 inline-block break-all text-sm font-semibold text-brand-600 hover:underline dark:text-brand-400"
              >
                {siteConfig.contactEmail}
              </a>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="mb-2 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
              </div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Reporting a Bug?</h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Please mention the tool name, your browser (Chrome, Safari, Firefox, Edge), and device
                type (mobile or desktop). Never email sensitive personal documents.
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 md:col-span-3 dark:border-slate-800 dark:bg-slate-900/60"
          >
            <div>
              <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Topic
              </label>
              <select
                id="contact-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              >
                <option>General Feedback</option>
                <option>Tool Issue / Bug Report</option>
                <option>Feature Request</option>
                <option>Privacy or Legal Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-msg" className="block text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-400">
                Message
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message here…"
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm dark:border-slate-700 dark:bg-slate-800"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Compose Email</span>
            </button>

            {submitted && (
              <p className="flex items-center gap-2 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  Your email client was prompted to send the message to {siteConfig.contactEmail}.
                </span>
              </p>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
