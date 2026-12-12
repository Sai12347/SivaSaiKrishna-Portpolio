import { ArrowUpRight, Check, Copy, Download, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE, RESUME_PDF_PATH } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';

interface ContactSectionProps {
  onOpenResume: () => void;
}

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedValues, setSubmittedValues] =
    useState<ContactFormValues | null>(null);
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

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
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
      className="border-t border-[#1E222B] bg-[#0A0C11]"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Coordinates */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#9AA1B2]">
              04. Contact &amp; Availability
            </p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#F5F4F0] sm:text-5xl text-balance"
            >
              Open for software engineering roles in{' '}
              <span className="italic text-[#F2B705]">Hyderabad.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#B4B9C5]">
              Based in {PROFILE.location} and available for on-site Java, backend, and full-stack software engineering roles. Reach out directly or send a structured inquiry here.
            </p>

            {/* Hairline Contact Directory */}
            <dl className="mt-8 divide-y divide-[#1E222B] border-t border-b border-[#1E222B] text-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <dt className="text-[#9AA1B2]">Email</dt>
                <dd className="flex items-center gap-2">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-medium text-[#F5F4F0] transition-colors hover:text-[#F2B705]"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[#252A36] bg-[#10141C] px-2.5 py-1 text-xs font-medium text-[#D6D9E0] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#34D399]" aria-hidden="true" />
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
                <dt className="text-[#9AA1B2]">Phone</dt>
                <dd>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="font-mono-tabular font-medium text-[#F5F4F0] transition-colors hover:text-[#F2B705]"
                  >
                    {PROFILE.phone}
                  </a>
                </dd>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <dt className="text-[#9AA1B2]">GitHub</dt>
                <dd>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#F5F4F0] transition-colors hover:text-[#F2B705]"
                  >
                    {PROFILE.githubDisplay}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 py-4">
                <dt className="text-[#9AA1B2]">LinkedIn</dt>
                <dd>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#F5F4F0] transition-colors hover:text-[#F2B705]"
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
                className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#F5F4F0] px-4 py-2 text-sm font-semibold text-[#090A0D] transition-colors hover:bg-[#F2B705] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
              >
                Preview Resume
              </button>
              <a
                href={RESUME_PDF_PATH}
                download="Chenchu_Siva_Sai_Krishna_Resume.pdf"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#282F3D] bg-[#0D1016] px-4 py-2 text-sm font-medium text-[#F5F4F0] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>

          {/* Right Column: Frontend Contact Form */}
          <div className="rounded-2xl border border-[#1F242E] bg-[#0F131B] p-6 sm:p-8 lg:col-span-7">
            {submittedValues ? (
              <div data-testid="contact-confirmation" className="py-6">
                <p className="text-xs font-medium text-[#34D399]">
                  Message Draft Ready
                </p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#F5F4F0]">
                  Thank you, {submittedValues.name}.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B4B9C5]">
                  Because this portfolio runs purely on the frontend, your note is formatted and ready to open in your email client addressed to{' '}
                  <span className="font-medium text-[#F5F4F0]">{PROFILE.email}</span>.
                </p>

                <div className="mt-6 rounded-xl border border-[#232833] bg-[#080A0F] p-4 text-sm text-[#C2C7D2]">
                  <p className="font-medium text-[#F5F4F0]">
                    Subject: {submittedValues.subject}
                  </p>
                  <p className="mt-2 whitespace-pre-line text-[#B4B9C5]">
                    {submittedValues.message}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={buildMailtoHref(PROFILE.email, submittedValues)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#090A0D] transition-colors hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Open in Email App
                  </a>
                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#282F3D] bg-[#0D1016] px-4 py-2 text-sm font-medium text-[#F5F4F0] transition-colors hover:border-[#F2B705] hover:text-[#F2B705] cursor-pointer"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 className="font-display text-2xl font-semibold text-[#F5F4F0]">
                  Send a Note
                </h3>
                <p className="mt-1 text-sm text-[#9AA1B2]">
                  Share role details, interview scheduling, or project feedback.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#E4E6EB]"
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
                      className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-[#080A0F] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#6B7280] transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-[#F87171] focus:border-[#F87171]'
                          : 'border-[#252A36] focus:border-[#F2B705]'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#FCA5A5]"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#E4E6EB]"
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
                      className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-[#080A0F] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#6B7280] transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-[#F87171] focus:border-[#F87171]'
                          : 'border-[#252A36] focus:border-[#F2B705]'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-[#FCA5A5]"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-medium text-[#E4E6EB]"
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
                    className={`mt-1.5 block min-h-[44px] w-full rounded-lg border bg-[#080A0F] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#6B7280] transition-colors focus:outline-none ${
                      errors.subject
                        ? 'border-[#F87171] focus:border-[#F87171]'
                        : 'border-[#252A36] focus:border-[#F2B705]'
                    }`}
                  />
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#FCA5A5]"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#E4E6EB]"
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
                    className={`mt-1.5 block w-full rounded-lg border bg-[#080A0F] px-3.5 py-2.5 text-sm text-[#F5F4F0] placeholder:text-[#6B7280] transition-colors focus:outline-none ${
                      errors.message
                        ? 'border-[#F87171] focus:border-[#F87171]'
                        : 'border-[#252A36] focus:border-[#F2B705]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#FCA5A5]"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#9AA1B2]">
                    Frontend-only form — prepares a pre-filled email draft directly.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#F2B705] px-5 py-2.5 text-sm font-semibold text-[#090A0D] transition-colors duration-150 hover:bg-[#FACC15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] whitespace-nowrap shrink-0 cursor-pointer"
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
