import { ArrowUpRight, Check, Copy, Download, Send } from 'lucide-react';
import { useState } from 'react';
import { PROFILE, RESUME_PDF_PATH } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
} from '../utils/portfolioLogic';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({ onOpenResume }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submittedValues, setSubmittedValues] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    }
  };

  const handleChange = (field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedValues({ ...values });
  };

  const handleResetForm = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmittedValues(null);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Coordinates */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#6E6E73]">
              04. Contact &amp; Availability
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F] sm:text-5xl text-balance"
            >
              Let’s connect.{' '}
              <span className="text-[#6E6E73]">
                Open for software roles in Hyderabad.
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#424245]">
              Based in {PROFILE.location} and available for on-site Java, backend, and full-stack software engineering roles. Reach out directly or send a structured inquiry here.
            </p>

            {/* Hairline Contact Directory */}
            <dl className="mt-8 divide-y divide-[#E8E8ED] border-t border-b border-[#E8E8ED] text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <dt className="text-[#6E6E73]">Email</dt>
                <dd className="flex items-center gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-[#1D1D1F] transition-colors hover:text-[#0071E3]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-[#D2D2D7] bg-white px-3 py-1 text-xs font-medium text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:text-[#0071E3] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#137333]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </dd>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <dt className="text-[#6E6E73]">Phone</dt>
                <dd>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="font-mono-tabular font-medium text-[#1D1D1F] transition-colors hover:text-[#0071E3]"
                  >
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <dt className="text-[#6E6E73]">GitHub</dt>
                <dd>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0071E3] transition-colors hover:underline"
                  >
                    {PROFILE.githubDisplay}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <dt className="text-[#6E6E73]">LinkedIn</dt>
                <dd>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0071E3] transition-colors hover:underline"
                  >
                    siva-sai-krishna
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#1D1D1F] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#3A3A3C] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
              >
                Preview Resume
              </button>
              <a
                href={RESUME_PDF_PATH}
                download="Chenchu_Siva_Sai_Krishna_Resume.pdf"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#D2D2D7] bg-white px-5 py-2 text-sm font-medium text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:text-[#0071E3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>

          {/* Right Column: Frontend Contact Form */}
          <div className="rounded-[28px] bg-[#F5F5F7] p-6 sm:p-8 lg:col-span-7">
            {submittedValues ? (
              <div data-testid="contact-confirmation" className="py-6">
                <p className="text-xs font-semibold text-[#137333]">
                  Message Draft Ready
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1D1D1F]">
                  Thank you, {submittedValues.name}.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#424245]">
                  Because this portfolio runs purely on the frontend, your note is formatted and ready to open in your email client addressed to{' '}
                  <span className="font-medium text-[#1D1D1F]">{PROFILE.email}</span>.
                </p>

                <div className="mt-6 rounded-2xl border border-[#E5E5EA] bg-white p-4 text-sm text-[#424245]">
                  <p className="font-semibold text-[#1D1D1F]">
                    Subject: {submittedValues.subject}
                  </p>
                  <p className="mt-2 whitespace-pre-line text-[#424245]">
                    {submittedValues.message}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(PROFILE.email, submittedValues)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0077ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#D2D2D7] bg-white px-5 py-2 text-sm font-medium text-[#1D1D1F] transition-colors hover:border-[#0071E3] hover:text-[#0071E3] cursor-pointer"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F]">
                  Send a Note
                </h3>
                <p className="mt-1 text-sm text-[#6E6E73]">
                  Share role details, interview scheduling, or project feedback.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#1D1D1F]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder="Recruiter or Hiring Manager"
                      className={`mt-1.5 block min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-[#D93025] focus:border-[#D93025]'
                          : 'border-[#D2D2D7] focus:border-[#0071E3]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#D93025]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#1D1D1F]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className={`mt-1.5 block min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-[#D93025] focus:border-[#D93025]'
                          : 'border-[#D2D2D7] focus:border-[#0071E3]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#D93025]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#1D1D1F]"
                  >
                    Subject or Role
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="e.g. Software Development Engineer — Hyderabad"
                    className={`mt-1.5 block min-h-[44px] w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] transition-colors focus:outline-none ${
                      errors.subject
                        ? 'border-[#D93025] focus:border-[#D93025]'
                        : 'border-[#D2D2D7] focus:border-[#0071E3]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#D93025]"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#1D1D1F]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder="Tell me about the team, role, or engineering challenge..."
                    className={`mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-[#D93025] focus:border-[#D93025]'
                        : 'border-[#D2D2D7] focus:border-[#0071E3]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#D93025]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#6E6E73]">
                    Frontend-only form — prepares a pre-filled email draft directly.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0071E3] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#0077ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Prepare Email
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
