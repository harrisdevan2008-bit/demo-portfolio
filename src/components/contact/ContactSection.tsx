import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_DATA, type ContactLink } from '../../data/contact';
import { isConfiguredUrl } from '../../utils/links';
import { SectionShell } from '../ui/SectionShell';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

function getLinkIcon(id: string) {
  switch (id) {
    case 'email':
      return Mail;
    case 'phone':
      return Phone;
    case 'linkedin':
      return Linkedin;
    case 'github':
      return Github;
    case 'instagram':
      return Instagram;
    default:
      return ExternalLink;
  }
}

function validateFields(name: string, email: string, message: string): FormErrors {
  const errors: FormErrors = {};

  if (name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailTrimmed = email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.trim().length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }

  return errors;
}

function ContactChannelCard({ link }: { link: ContactLink }) {
  const Icon = getLinkIcon(link.id);
  const configured = isConfiguredUrl(link.href);

  if (configured) {
    const isExternal = link.href.startsWith('http');
    return (
      <a
        href={link.href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.025] px-4 py-3.5 transition-colors hover:border-[#E2B86B]/50 hover:bg-white/[0.05] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#E2B86B]">
            <Icon className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="font-mono text-[10px] tracking-[0.16em] text-[#6B7280] uppercase">
              {link.label}
            </p>
            <p className="truncate text-sm font-medium text-[#F3F4F6]">{link.value}</p>
          </div>
        </div>
        <ExternalLink className="h-4 w-4 shrink-0 text-[#6B7280] transition-colors group-hover:text-[#E2B86B]" />
      </a>
    );
  }

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-white/12 bg-white/[0.015] px-4 py-3.5">
      <div className="flex min-w-0 items-center gap-3.5">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.02] text-[#9CA3AF]">
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[10px] tracking-[0.16em] text-[#6B7280] uppercase">
            {link.label}
          </p>
          <p className="truncate text-sm text-[#9CA3AF]">{link.value}</p>
        </div>
      </div>
      <span className="shrink-0 font-mono text-[10px] text-[#6B7280]">Editable</span>
    </div>
  );
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('');

    const fieldErrors = validateFields(name, email, message);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      setStatus('error');
      setFeedback('Please fix the highlighted fields before sending.');
      return;
    }

    // Never show success unless a real Formspree/Web3Forms endpoint is configured and succeeds
    const endpointConfigured = isConfiguredUrl(CONTACT_DATA.formEndpoint);
    const web3KeyValid =
      CONTACT_DATA.provider !== 'web3forms' ||
      (Boolean(CONTACT_DATA.web3formsAccessKey) &&
        !CONTACT_DATA.web3formsAccessKey?.includes('[PLACEHOLDER'));

    if (!endpointConfigured || !web3KeyValid) {
      setStatus('error');
      setFeedback(
        'Form endpoint is not configured yet. Add your Formspree endpoint or Web3Forms key in src/data/contact.ts before sending.'
      );
      return;
    }

    setStatus('submitting');

    try {
      const payload =
        CONTACT_DATA.provider === 'web3forms'
          ? {
              access_key: CONTACT_DATA.web3formsAccessKey,
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
            }
          : {
              name: name.trim(),
              email: email.trim(),
              message: message.trim(),
            };

      const response = await fetch(CONTACT_DATA.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      let responseData: { success?: boolean; error?: string; errors?: unknown[] } | null = null;
      try {
        responseData = await response.json();
      } catch {
        responseData = null;
      }

      const delivered =
        response.ok &&
        (CONTACT_DATA.provider === 'web3forms'
          ? responseData?.success === true
          : !responseData?.errors);

      if (!delivered) {
        setStatus('error');
        setFeedback(
          responseData?.error ??
            `Message could not be sent (server responded ${response.status}). Please verify your endpoint.`
        );
        return;
      }

      setStatus('success');
      setFeedback('Your message has been sent successfully.');
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
    } catch {
      setStatus('error');
      setFeedback('Network error while sending your message. Please try again later.');
    }
  };

  return (
    <SectionShell
      id="contact"
      kicker="10 / Connect"
      title="Contact"
      subtitle="[PLACEHOLDER: Direct channels and a validated contact form connected to Formspree or Web3Forms.]"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Direct Channels & Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/10 bg-[#0D1016]/90 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:p-8 lg:col-span-5"
        >
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#E2B86B] uppercase">
            Direct Channels
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold text-[#F3F4F6]">
            Let&apos;s Collaborate
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
            [PLACEHOLDER: Availability note or preferred way to reach out for web, app, video, or design projects.]
          </p>

          <div className="mt-6 space-y-3">
            {CONTACT_DATA.links.map((link) => (
              <ContactChannelCard key={link.id} link={link} />
            ))}
          </div>
        </motion.div>

        {/* Right: Validated Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-3xl border border-white/10 bg-[#0D1016]/90 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.6)] sm:p-8 lg:col-span-7"
        >
          <p className="font-mono text-[11px] tracking-[0.2em] text-[#E2B86B] uppercase">
            Send a Message
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block font-mono text-xs tracking-wider text-[#D1D5DB] uppercase"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Your full name"
                className="w-full rounded-xl border border-white/12 bg-[#07090D] px-4 py-3 text-sm text-[#F3F4F6] placeholder:text-[#6B7280] focus:border-[#E2B86B] focus:outline-none"
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1.5 text-xs text-[#FCA5A5]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block font-mono text-xs tracking-wider text-[#D1D5DB] uppercase"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/12 bg-[#07090D] px-4 py-3 text-sm text-[#F3F4F6] placeholder:text-[#6B7280] focus:border-[#E2B86B] focus:outline-none"
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1.5 text-xs text-[#FCA5A5]">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block font-mono text-xs tracking-wider text-[#D1D5DB] uppercase"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Tell me about your project, timeline, or idea..."
                className="w-full resize-y rounded-xl border border-white/12 bg-[#07090D] px-4 py-3 text-sm text-[#F3F4F6] placeholder:text-[#6B7280] focus:border-[#E2B86B] focus:outline-none"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-[#FCA5A5]">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Status Feedback Banner */}
            {status === 'success' && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-2xl border border-[#10B981]/35 bg-[#10B981]/10 p-4 text-sm text-[#A7F3D0]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                <span>{feedback}</span>
              </div>
            )}

            {status === 'error' && feedback && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-2xl border border-[#EF4444]/35 bg-[#EF4444]/10 p-4 text-sm text-[#FECACA]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F87171]" />
                <span>{feedback}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="font-mono text-[11px] text-[#6B7280]">
                Provider: {CONTACT_DATA.provider === 'web3forms' ? 'Web3Forms' : 'Formspree'}
              </p>

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex items-center gap-2 rounded-full bg-[#E2B86B] px-6 py-3 text-sm font-semibold text-[#07080A] transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2B86B]"
              >
                <Send className="h-4 w-4" />
                <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </SectionShell>
  );
}
