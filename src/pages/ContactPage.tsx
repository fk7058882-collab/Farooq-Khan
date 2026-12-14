import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import type { ProfileConfig } from '../types/portfolio';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  isPlaceholder,
  isValidHttpUrl,
} from '../data/portfolioData';

interface ContactPageProps {
  profile: ProfileConfig;
  initialSubject: string;
  onClearInitialSubject: () => void;
  onOpenCustomizer: () => void;
}

interface SubmissionSuccess {
  id: string;
  submittedAt: string;
  fullName: string;
  subject: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  profile,
  initialSubject,
  onClearInitialSubject,
  onOpenCustomizer,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(initialSubject || '');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<SubmissionSuccess | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  const whatsappUrl = buildWhatsAppUrl(
    profile,
    subject
      ? `Hello! I would like to inquire about: ${subject}`
      : 'Hello! I would like to discuss working together.'
  );
  const mailtoUrl = buildMailtoUrl(profile, subject || 'Project Inquiry');

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (subject.trim().length < 2) {
      setErrorMsg('Please enter a subject for your inquiry.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please enter a brief message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        id?: string;
        submittedAt?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || 'Unable to send your message right now. Please try again.');
        return;
      }

      setSuccessInfo({
        id: data.id || 'submitted',
        submittedAt: data.submittedAt || new Date().toISOString(),
        fullName: fullName.trim(),
        subject: subject.trim(),
      });
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
      onClearInitialSubject();
    } catch {
      setErrorMsg('Network error while sending your message. You can also reach out via WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const socialItems = [
    { name: 'Facebook', value: profile.facebookUrl },
    { name: 'Instagram', value: profile.instagramUrl },
    { name: 'LinkedIn', value: profile.linkedinUrl },
  ];

  return (
    <div>
      {/* 1. CONTACT HEADER */}
      <section className="bg-[#050D1D] text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-semibold text-[#4B8BFF]">
              Contact {profile.name}
            </p>
            <h1
              className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Discuss Your Next Campaign or Brand Project
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Reach out to {profile.name} via WhatsApp for fast conversation, send an email
              directly, or submit your project details using the form below.
            </p>
          </div>
        </div>
      </section>

      {/* 2. TWO-COLUMN CONTACT CHANNELS + FORM */}
      <section className="bg-[#F8FAFC] py-14 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Direct Details & Social Links */}
            <div className="lg:col-span-5 space-y-6">
              {/* Primary Direct Channels */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-[#08142B]">
                    {profile.name} — Direct Channels
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    {profile.supportingHeadline}
                  </p>
                </div>

                {/* Email Row */}
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-500">Email</span>
                    <button
                      type="button"
                      onClick={() => handleCopy('email', profile.email)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#1D6BFF] transition-colors cursor-pointer"
                    >
                      {copiedField === 'email' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span className="text-emerald-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={mailtoUrl}
                    className="flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#08142B] hover:text-[#1D6BFF] transition-colors break-all"
                  >
                    <Mail className="w-4 h-4 text-[#1D6BFF] shrink-0" />
                    <span>{profile.email}</span>
                  </a>
                </div>

                {/* WhatsApp Row */}
                <div className="p-4 rounded-xl bg-[#08142B] text-white space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-300">WhatsApp</span>
                    <button
                      type="button"
                      onClick={() => handleCopy('whatsapp', profile.whatsappDisplay)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedField === 'whatsapp' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#4B8BFF]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-sm sm:text-base font-semibold text-white">
                    {profile.whatsappDisplay}
                  </p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#1D6BFF] hover:bg-[#1558D6] rounded-lg transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Social Links */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-bold text-[#08142B]">Social Profiles</h2>
                  <button
                    type="button"
                    onClick={onOpenCustomizer}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D6BFF] hover:text-[#1558D6] transition-colors cursor-pointer"
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Edit Links</span>
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {socialItems.map((item) => {
                    const validUrl =
                      !isPlaceholder(item.value) && isValidHttpUrl(item.value)
                        ? item.value
                        : null;

                    return (
                      <div
                        key={item.name}
                        className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-500">{item.name}</p>
                          <p className="text-sm font-medium text-[#08142B] truncate">{item.value}</p>
                        </div>

                        {validUrl ? (
                          <a
                            href={validUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D6BFF] hover:text-[#1558D6] shrink-0"
                          >
                            <span>Visit</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={onOpenCustomizer}
                            className="text-xs font-semibold text-slate-500 hover:text-[#1D6BFF] shrink-0 cursor-pointer"
                          >
                            Set Link
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Working Contact Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-7 sm:p-10">
              <div className="mb-6 space-y-1.5">
                <h2 className="text-2xl font-bold text-[#08142B] tracking-tight">
                  Send a Project Inquiry
                </h2>
                <p className="text-sm text-slate-600">
                  Fill out the details below and I will respond promptly with next steps.
                </p>
              </div>

              {successInfo && (
                <div
                  role="status"
                  className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-5 text-emerald-950 space-y-2"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="text-sm font-bold">
                        Message received — thank you, {successInfo.fullName}.
                      </p>
                      <p className="text-xs text-emerald-800">
                        Inquiry about &ldquo;{successInfo.subject}&rdquo; logged (Reference:{' '}
                        <span className="font-mono">{successInfo.id}</span>).
                      </p>
                    </div>
                  </div>
                  <div className="pl-8 pt-1 flex flex-wrap items-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        profile,
                        `Hello! I just submitted an inquiry (${successInfo.id}) regarding: ${successInfo.subject}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-emerald-800 underline hover:text-emerald-950"
                    >
                      Follow up instantly on WhatsApp
                    </a>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="mb-6 rounded-xl bg-rose-50 border border-rose-200 p-4 flex items-start gap-3 text-rose-900"
                >
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <p className="text-sm font-medium">{errorMsg}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-sm font-semibold text-[#08142B] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Morgan"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-white text-[#08142B] placeholder:text-slate-400 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#08142B] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-white text-[#08142B] placeholder:text-slate-400 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-[#08142B] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Meta Ads Management or Brand Identity Design"
                    className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-white text-[#08142B] placeholder:text-slate-400 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#08142B] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your business, goals, and timeline..."
                    className="w-full px-4 py-3 text-sm rounded-xl border border-slate-300 bg-white text-[#08142B] placeholder:text-slate-400 focus:border-[#1D6BFF] focus:ring-2 focus:ring-[#1D6BFF]/20 outline-none transition-colors resize-y"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-white bg-[#1D6BFF] hover:bg-[#1558D6] disabled:opacity-60 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6BFF]"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  <a
                    href={mailtoUrl}
                    className="text-xs font-medium text-slate-500 hover:text-[#08142B] transition-colors"
                  >
                    Or open in your default email app
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
