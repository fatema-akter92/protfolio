import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalData } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) next.subject = 'Please add a subject.';
    if (!formData.message.trim()) {
      next.message = 'Please write your message.';
    } else if (formData.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 550);
  };

  return (
    <section id="contact" className="py-20 lg:py-24 ed-divider bg-[var(--bg-alt)]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="sec-head">
          <div className="sec-ghost" aria-hidden="true">Contact</div>
          <span className="font-mono-meta text-xs uppercase tracking-[0.16em] text-cyan-accent block mb-2">
            Say hello
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)] tracking-tight">
            Get In <em className="font-serif-italic text-cyan-accent font-normal">Touch</em>
          </h2>
          <p className="text-sm sm:text-base text-[var(--ink-2)] mt-2 max-w-xl">
            Open to full-stack engineering roles, internships, and collaborative product builds.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5">
            <div className="ed-card rounded-3xl p-7 sm:p-8 space-y-6">
              <p className="text-sm text-[var(--ink-2)] leading-relaxed">
                Whether you have a full-stack web idea, an API to build, or a role to fill, I&apos;d
                love to hear about it. I reply to every message within a day.
              </p>

              <ul className="space-y-3">
                <li className="p-4 rounded-2xl bg-[var(--surface-soft)] border border-[var(--line)] flex items-center justify-between gap-3">
                  <a href={`mailto:${personalData.email}`} className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[var(--cyan-soft)] text-cyan-accent flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0">
                      <small className="block font-mono-meta text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        Email
                      </small>
                      <span className="block text-sm font-semibold text-[var(--ink)] truncate">
                        {personalData.email}
                      </span>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[var(--surface)] border border-[var(--line)] text-xs font-medium text-[var(--ink-2)] hover:text-cyan-accent shrink-0 cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </li>

                <li>
                  <a
                    href={personalData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-[var(--surface-soft)] border border-[var(--line)] hover:border-[var(--cyan)] flex items-center gap-3 transition-colors"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[var(--cyan-soft)] text-cyan-accent flex items-center justify-center shrink-0">
                      <LinkedinIcon className="w-4 h-4" />
                    </span>
                    <div>
                      <small className="block font-mono-meta text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        LinkedIn
                      </small>
                      <span className="block text-sm font-semibold text-[var(--ink)]">
                        Profile &amp; experience
                      </span>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href={personalData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-[var(--surface-soft)] border border-[var(--line)] hover:border-[var(--cyan)] flex items-center gap-3 transition-colors"
                  >
                    <span className="w-10 h-10 rounded-xl bg-[var(--cyan-soft)] text-cyan-accent flex items-center justify-center shrink-0">
                      <GithubIcon className="w-4 h-4" />
                    </span>
                    <div>
                      <small className="block font-mono-meta text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                        GitHub
                      </small>
                      <span className="block text-sm font-semibold text-[var(--ink)]">
                        Code and pinned builds
                      </span>
                    </div>
                  </a>
                </li>

                <li className="p-4 rounded-2xl bg-[var(--surface-soft)] border border-[var(--line)] flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-[var(--cyan-soft)] text-cyan-accent flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <small className="block font-mono-meta text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Location
                    </small>
                    <span className="block text-sm font-semibold text-[var(--ink)]">
                      {personalData.location}
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="ed-card rounded-3xl p-7 sm:p-8">
              {isSubmitted && (
                <div className="mb-6 p-4 rounded-2xl bg-[var(--cyan-soft)] border border-[var(--cyan)]/40 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-cyan-accent shrink-0 mt-0.5" />
                  <div className="flex-1 text-sm">
                    <strong className="block text-[var(--ink)]">Message sent!</strong>
                    <span className="text-[var(--ink-2)] text-xs">
                      Thank you for reaching out. I will reply as soon as possible.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="font-mono-meta text-[11px] uppercase text-cyan-accent font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-2)] font-medium"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={`w-full px-4 py-3 rounded-xl bg-[var(--bg)] border text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 transition ${
                        errors.name
                          ? 'border-red-400 focus:ring-red-300'
                          : 'border-[var(--line)] focus:border-[var(--cyan)] focus:ring-[var(--cyan-soft)]'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="block font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-2)] font-medium"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-[var(--bg)] border text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 transition ${
                        errors.email
                          ? 'border-red-400 focus:ring-red-300'
                          : 'border-[var(--line)] focus:border-[var(--cyan)] focus:ring-[var(--cyan-soft)]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-2)] font-medium"
                  >
                    Subject *
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Full-stack project, internship, or inquiry"
                    className={`w-full px-4 py-3 rounded-xl bg-[var(--bg)] border text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 transition ${
                      errors.subject
                        ? 'border-red-400 focus:ring-red-300'
                        : 'border-[var(--line)] focus:border-[var(--cyan)] focus:ring-[var(--cyan-soft)]'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="block font-mono-meta text-[11px] uppercase tracking-wider text-[var(--ink-2)] font-medium"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write a brief note about your project or role..."
                    className={`w-full px-4 py-3 rounded-xl bg-[var(--bg)] border text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:outline-none focus:ring-2 transition resize-none ${
                      errors.message
                        ? 'border-red-400 focus:ring-red-300'
                        : 'border-[var(--line)] focus:border-[var(--cyan)] focus:ring-[var(--cyan-soft)]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[var(--cyan-deep)] text-white dark:text-[#061317] text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
