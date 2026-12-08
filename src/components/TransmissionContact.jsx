// src/components/TransmissionContact.jsx
import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Send } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { GithubIcon, LinkedinIcon } from './ui/BrandIcons';
import TacticalPanel from './ui/TacticalPanel';

export default function TransmissionContact() {
  const { content } = useLanguage();
  const { contact, profile, footer } = content;

  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(copyTimerRef.current);
  }, []);

  // Copies email address to clipboard with a 2-second visual confirmation
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // If no Formspree endpoint is configured yet, open the user's email client cleanly
    if (!profile.formspreeEndpoint) {
      const subject = encodeURIComponent(`${contact.mailtoSubjectPrefix} ${formState.name}`);
      const body = encodeURIComponent(
        `${contact.mailtoFromLabel}: ${formState.name} (${formState.email})\n\n${formState.message}`
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(profile.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formState),
      });

      if (!res.ok) throw new Error('Submission failed');
      setStatus('success');
      setFormState({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <section
        id="contact"
        className="mx-auto max-w-6xl scroll-mt-60 px-4 pt-14 pb-16 sm:scroll-mt-36 sm:px-6"
      >
        <div className="mb-6">
          <h2 className="font-display text-2xl font-bold tracking-wider text-bone uppercase sm:text-3xl">
            {contact.heading}
          </h2>
          <p className="font-mono text-[11px] tracking-[0.2em] text-ash uppercase">
            {contact.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Direct Channels & Copy Email */}
          <TacticalPanel
            label={contact.channelsTitle}
            rightText={profile.unitCode}
            className="lg:col-span-5"
          >
            <p className="text-sm leading-relaxed text-ash">{contact.intro}</p>

            <div className="mt-6 border border-gridline-strong bg-void p-4 font-mono">
              <p className="text-[10px] tracking-widest text-signal-orange uppercase">
                {contact.emailLabel}
              </p>
              <p className="mt-1 break-all text-sm text-bone">{profile.email}</p>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-bone bg-chassis px-3 py-2 text-xs font-bold tracking-widest text-bone uppercase transition hover:bg-bone hover:text-void"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? contact.copiedBtn : contact.copyBtn}</span>
              </button>

              <div className="mt-3 border-t border-gridline pt-3">
                <p className="text-[10px] tracking-widest text-signal-orange uppercase">
                  {contact.phoneLabel}
                </p>
                <a
                  href={profile.phoneHref}
                  className="mt-0.5 inline-block text-sm text-bone transition hover:text-signal-orange"
                >
                  {profile.phone}
                </a>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 font-mono text-xs">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-gridline-strong bg-void py-2.5 text-bone transition hover:border-signal-orange hover:text-signal-orange"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GITHUB</span>
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-gridline-strong bg-void py-2.5 text-bone transition hover:border-signal-orange hover:text-signal-orange"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LINKEDIN</span>
              </a>
            </div>
          </TacticalPanel>

          {/* Right: Contact Form */}
          <TacticalPanel
            label={contact.formTitle}
            rightText={
              profile.formspreeEndpoint ? contact.formStatusHttps : contact.formStatusMailto
            }
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] font-bold tracking-widest text-ash uppercase"
                  >
                    {contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder={contact.namePlaceholder}
                    className="w-full border border-gridline-strong bg-void px-3.5 py-2.5 font-mono text-xs text-bone placeholder:text-ash/50 focus:border-signal-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] font-bold tracking-widest text-ash uppercase"
                  >
                    {contact.emailFieldLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    placeholder={contact.emailPlaceholder}
                    className="w-full border border-gridline-strong bg-void px-3.5 py-2.5 font-mono text-xs text-bone placeholder:text-ash/50 focus:border-signal-orange focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] font-bold tracking-widest text-ash uppercase"
                >
                  {contact.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder={contact.messagePlaceholder}
                  className="w-full resize-y border border-gridline-strong bg-void px-3.5 py-2.5 font-mono text-xs text-bone placeholder:text-ash/50 focus:border-signal-orange focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex cursor-pointer items-center gap-2 bg-signal-orange px-6 py-2.5 font-mono text-xs font-bold tracking-widest text-void uppercase transition hover:bg-signal-orange-hover disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{status === 'sending' ? contact.sendingBtn : contact.submitBtn}</span>
              </button>

              {status === 'success' && (
                <p role="status" className="font-mono text-xs text-telemetry">
                  ✓ {contact.successMsg}
                </p>
              )}
              {status === 'error' && (
                <p role="alert" className="font-mono text-xs text-signal-orange">
                  ! {contact.errorMsg}
                </p>
              )}
            </form>
          </TacticalPanel>
        </div>
      </section>

      {/* Signature End-of-Transmission Footer */}
      <footer className="border-t border-gridline bg-void py-10">
        <div className="mx-auto max-w-6xl px-4 text-center font-mono sm:px-6">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-signal-orange/70" aria-hidden="true" />
            <span className="text-xs font-bold tracking-[0.28em] text-bone uppercase">
              {footer.endText}
            </span>
            <span className="h-px w-12 bg-signal-orange/70" aria-hidden="true" />
          </div>

          <div className="mt-4 flex flex-col items-center justify-between gap-2 text-[11px] text-ash sm:flex-row">
            <span>
              © {new Date().getFullYear()} {footer.builtWith}
            </span>
            <a href="#top" className="text-signal-orange hover:underline">
              {footer.backToTop}
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
