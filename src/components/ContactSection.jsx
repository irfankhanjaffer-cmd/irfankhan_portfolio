import { useEffect, useState } from 'react';
import { ArrowDownLeft, Check, CheckCircle2, Copy, Loader2 } from 'lucide-react';
import { PROFILE, VMAKITEC } from '../data/portfolio';
import MagneticButton from './MagneticButton';

export default function ContactSection({ selectedService }) {
  const [mode, setMode] = useState('hire');
  const [service, setService] = useState(selectedService || 'Web Development');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState('');

  useEffect(() => {
    const tick = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setLocalTime(`${formatted} IST`);
      } catch {
        setLocalTime('IST');
      }
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (selectedService) {
      setMode('vmakitec');
      setService(selectedService);
    }
  }, [selectedService]);

  const handleCopy = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: PROFILE.web3formsKey,
          subject:
            mode === 'vmakitec'
              ? `[VMAKITEC Inquiry] ${service} — ${name}`
              : `[Hiring Opportunity] From ${name}`,
          from_name: name,
          email,
          organization,
          inquiry_type: mode === 'vmakitec' ? `VMAKITEC (${service})` : 'Hiring / Placement',
          message,
        }),
      });
      const data = await response.json();
      if (data.success) {
        setStatus('success');
        setName('');
        setEmail('');
        setOrganization('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer id="contact" className="relative bg-ink text-white overflow-x-clip">
      {/* Curved white-to-charcoal transition (signature Dennis / Aadarsh footer) */}
      <div className="pointer-events-none relative h-16 w-full bg-ink sm:h-24">
        <div className="absolute inset-x-[-6%] -top-1 h-full rounded-b-[100%] bg-paper shadow-sm" />
      </div>

      <div className="mx-auto max-w-[1320px] px-6 pt-16 pb-20 sm:px-10 sm:pt-24 sm:pb-10 md:px-14">
        {/* Heading row */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 sm:gap-6">
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.fullName}
                className="h-14 w-14 rounded-full object-cover object-top sm:h-20 sm:w-20"
              />
              <h2 className="text-4xl font-normal tracking-[-0.025em] sm:text-6xl md:text-7xl">
                Let&apos;s work
              </h2>
            </div>
            <p className="mt-1 text-4xl font-normal tracking-[-0.025em] sm:text-6xl md:text-7xl">
              together
            </p>
          </div>
          <ArrowDownLeft className="hidden h-7 w-7 text-white/75 sm:block" />
        </div>

        {/* Hairline divider crossed by giant cobalt circular button */}
        <div className="relative my-16 sm:my-20">
          <div className="h-px w-full bg-white/20" />
          <div className="mt-8 sm:absolute sm:top-1/2 sm:right-14 sm:mt-0 sm:-translate-y-1/2">
            <MagneticButton
              href="#inquiry-form"
              className="h-36 w-36 rounded-full bg-cobalt text-[15px] font-normal text-white shadow-2xl sm:h-44 sm:w-44"
              fillClassName="bg-cobalt-hover"
              strength={0.34}
            >
              Get in touch
            </MagneticButton>
          </div>
        </div>

        {/* Contact pill buttons */}
        <div className="flex flex-wrap gap-3 sm:gap-4">
          <MagneticButton
            onClick={handleCopy}
            className="rounded-full border border-white/25 px-7 py-4 text-sm text-white transition-colors hover:border-cobalt"
            fillClassName="bg-cobalt"
            strength={0.18}
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4 opacity-70" />}
            {PROFILE.email}
          </MagneticButton>
          <MagneticButton
            href={`tel:+${PROFILE.whatsappNumber}`}
            className="rounded-full border border-white/25 px-7 py-4 text-sm text-white transition-colors hover:border-cobalt"
            fillClassName="bg-cobalt"
            strength={0.18}
          >
            {PROFILE.phone}
          </MagneticButton>
        </div>

        {/* 5-step numbered editorial form */}
        <div id="inquiry-form" className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-12">
          <form onSubmit={handleSubmit} className="lg:col-span-8">
            <div className="mb-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setMode('hire')}
                className={`rounded-full px-5 py-2 text-xs transition-colors ${
                  mode === 'hire'
                    ? 'bg-cobalt text-white'
                    : 'border border-white/20 text-white/70 hover:text-white'
                }`}
              >
                Hire Irfan (AI/ML &amp; Data)
              </button>
              <button
                type="button"
                onClick={() => setMode('vmakitec')}
                className={`rounded-full px-5 py-2 text-xs transition-colors ${
                  mode === 'vmakitec'
                    ? 'bg-cobalt text-white'
                    : 'border border-white/20 text-white/70 hover:text-white'
                }`}
              >
                VMAKITEC Project
              </button>
            </div>

            <div className="border-t border-white/20 py-7">
              <label className="flex items-baseline gap-6">
                <span className="text-xs text-white/40">01</span>
                <span className="text-lg sm:text-xl">What&apos;s your name?</span>
              </label>
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name *"
                className="mt-4 w-full bg-transparent pl-10 text-lg text-white placeholder:text-white/30 focus:outline-none"
              />
            </div>

            <div className="border-t border-white/20 py-7">
              <label className="flex items-baseline gap-6">
                <span className="text-xs text-white/40">02</span>
                <span className="text-lg sm:text-xl">What&apos;s your email?</span>
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email *"
                className="mt-4 w-full bg-transparent pl-10 text-lg text-white placeholder:text-white/30 focus:outline-none"
              />
            </div>

            <div className="border-t border-white/20 py-7">
              <label className="flex items-baseline gap-6">
                <span className="text-xs text-white/40">03</span>
                <span className="text-lg sm:text-xl">What&apos;s the name of your organization?</span>
              </label>
              <input
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Company or team name"
                className="mt-4 w-full bg-transparent pl-10 text-lg text-white placeholder:text-white/30 focus:outline-none"
              />
            </div>

            {mode === 'vmakitec' && (
              <div className="border-t border-white/20 py-7">
                <label className="flex items-baseline gap-6">
                  <span className="text-xs text-white/40">04</span>
                  <span className="text-lg sm:text-xl">What services are you looking for?</span>
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-4 w-full bg-ink pl-10 text-lg text-white focus:outline-none"
                >
                  {VMAKITEC.services.map((s) => (
                    <option key={s.title} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="border-t border-white/20 py-7">
              <label className="flex items-baseline gap-6">
                <span className="text-xs text-white/40">{mode === 'vmakitec' ? '05' : '04'}</span>
                <span className="text-lg sm:text-xl">Your message</span>
              </label>
              <textarea
                required
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hello Irfan, can you help me with... *"
                className="mt-4 w-full resize-none bg-transparent pl-10 text-lg text-white placeholder:text-white/30 focus:outline-none"
              />
            </div>

            <div className="border-t border-white/20 pt-10">
              {status === 'success' && (
                <div className="mb-6 flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Message delivered! Irfan will get back to you shortly.</span>
                </div>
              )}
              {status === 'error' && (
                <p className="mb-6 text-sm text-red-400">
                  Could not send right now. Please email {PROFILE.email} directly.
                </p>
              )}

              <MagneticButton
                type="submit"
                disabled={status === 'sending'}
                className="h-32 w-32 rounded-full bg-cobalt text-sm text-white shadow-xl sm:h-40 sm:w-40 sm:text-[15px]"
                fillClassName="bg-cobalt-hover"
                strength={0.32}
              >
                {status === 'sending' ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Send it!'}
              </MagneticButton>
            </div>
          </form>

          {/* Right sidebar */}
          <aside className="space-y-10 lg:col-span-4 lg:pl-10">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                Contact Details
              </p>
              <div className="mt-3 space-y-2 text-sm text-white/90">
                <a href={`mailto:${PROFILE.email}`} className="block hover:text-cobalt-soft">
                  {PROFILE.email}
                </a>
                <a href={`mailto:${VMAKITEC.email}`} className="block hover:text-cobalt-soft">
                  {VMAKITEC.email}
                </a>
                <p className="pt-1 text-white/75">{PROFILE.phone}</p>
              </div>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">
                Business Details
              </p>
              <div className="mt-3 space-y-1 text-sm text-white/80">
                <p>{PROFILE.fullName}</p>
                <p>Co-Founder @ VMAKITEC</p>
                <p>{PROFILE.location}</p>
              </div>
            </div>
          </aside>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-end sm:justify-between sm:pr-36">
          <div className="flex flex-wrap gap-10">
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">Version</p>
              <p className="mt-1 text-sm text-white/90">2026 © Edition</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">Local Time</p>
              <p className="mt-1 text-sm text-white/90">{localTime}</p>
            </div>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/40">Socials</p>
            <div className="mt-1 flex flex-wrap gap-6 text-sm text-white/90">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-cobalt-soft transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-cobalt-soft transition-colors"
              >
                GitHub
              </a>
              <a
                href={VMAKITEC.website}
                target="_blank"
                rel="noreferrer"
                className="hover:text-cobalt-soft transition-colors"
              >
                VMAKITEC
              </a>
              <a
                href={`https://wa.me/${PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-cobalt-soft transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
