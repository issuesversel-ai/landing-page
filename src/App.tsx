import {
  AlertTriangle,
  CalendarCheck2,
  Check,
  ChevronDown,
  Copy,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { SITE_CONFIG, type FeatureItem } from './config';

function TelegramPlaneIcon({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M21.44 3.49a1.25 1.25 0 0 0-1.3-.18L2.97 10.42c-.93.39-.9 1.72.05 2.06l4.41 1.56 1.71 5.14c.27.82 1.32 1.02 1.88.36l2.58-3.03 4.69 3.43c.72.53 1.74.14 1.93-.74l2.42-14.37a1.25 1.25 0 0 0-.2-1.34ZM9.45 14.33l-.83 3.24-.97-3.03 9.71-6.51-7.91 6.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function WhatsAppLogoIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 5.8a10 10 0 0 0-8.64 15.05L6 26l5.25-1.37A10 10 0 1 0 16 5.8Z"
        fill="currentColor"
        fillOpacity="0.14"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M13.33 11.44c-.2-.45-.41-.46-.6-.47h-.51c-.18 0-.47.07-.71.33-.24.27-.93.9-.93 2.2 0 1.3.95 2.55 1.08 2.72.13.18 1.83 2.93 4.52 3.99 2.24.88 2.7.7 3.18.66.49-.05 1.57-.64 1.79-1.26.22-.62.22-1.15.16-1.26-.07-.11-.25-.18-.51-.31-.27-.13-1.57-.78-1.81-.86-.25-.09-.43-.13-.6.13-.18.27-.69.86-.85 1.04-.15.18-.31.2-.58.07-.27-.13-1.12-.41-2.14-1.32-.79-.7-1.32-1.57-1.48-1.83-.15-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.13-.15.18-.27.27-.44.09-.18.04-.33-.02-.47-.07-.13-.59-1.45-.83-1.97Z"
        fill="currentColor"
      />
    </svg>
  );
}

function FeatureIcon({ icon }: { icon: FeatureItem['icon'] }) {
  if (icon === 'shield') {
    return <ShieldCheck className="h-4 w-4 text-sky-300" aria-hidden="true" />;
  }
  if (icon === 'calendar') {
    return <CalendarCheck2 className="h-4 w-4 text-sky-300" aria-hidden="true" />;
  }
  return <Users className="h-4 w-4 text-sky-300" aria-hidden="true" />;
}

const smoothEase = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [usernameCopied, setUsernameCopied] = useState(false);
  const [activeEmblem, setActiveEmblem] = useState<'telegram' | 'whatsapp'>('telegram');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const emblemTimer = window.setInterval(() => {
      setActiveEmblem((prev) => (prev === 'telegram' ? 'whatsapp' : 'telegram'));
    }, 1000);

    return () => {
      window.clearInterval(emblemTimer);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? null : id));
  };

  const handleCopyUsername = async () => {
    const value = SITE_CONFIG.telegramUsername;
    let success = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(value);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        success = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        success = false;
      }
    }

    if (success) {
      setUsernameCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setUsernameCopied(false);
      }, 2400);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="cyber-grid-bg relative flex min-h-screen w-full flex-col items-center justify-center overflow-x-hidden px-4 py-8 sm:px-6 sm:py-12">
        {/* Subtle ambient radial glow behind main card */}
        <div
          aria-hidden="true"
          className="ambient-orb pointer-events-none absolute top-16 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/12 blur-[100px]"
        />

        <main className="relative z-10 w-full max-w-[440px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: smoothEase }}
            className="relative overflow-hidden rounded-[28px] border border-slate-700/55 bg-[#101726]/92 px-5 py-7 shadow-[0_24px_70px_rgba(2,6,23,0.72)] backdrop-blur-md sm:px-7 sm:py-9"
          >
            {/* Top subtle luminous hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/35 to-transparent"
            />

            {/* Top Alternating Emblem (Telegram & WhatsApp) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.38, delay: 0.04, ease: smoothEase }}
              className="flex justify-center"
            >
              <div className="emblem-float emblem-glow relative flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-b from-[#1a263e] to-[#0c1322] text-sky-300">
                <AnimatePresence initial={false}>
                  {activeEmblem === 'telegram' ? (
                    <motion.span
                      key="telegram-emblem"
                      initial={{ opacity: 0, scale: 0.72 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.72 }}
                      transition={{ duration: 0.25, ease: smoothEase }}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <TelegramPlaneIcon className="h-11 w-11 -translate-x-0.5 translate-y-0.5 drop-shadow-[0_4px_12px_rgba(56,189,248,0.35)]" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="whatsapp-emblem"
                      initial={{ opacity: 0, scale: 0.72 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.72 }}
                      transition={{ duration: 0.25, ease: smoothEase }}
                      className="absolute inset-0 flex items-center justify-center text-emerald-300"
                    >
                      <WhatsAppLogoIcon className="h-12 w-12 drop-shadow-[0_4px_12px_rgba(52,211,153,0.35)]" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Title & Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.1, ease: smoothEase }}
              className="mt-5 text-center"
            >
              <h1 className="text-balance text-[2rem] font-bold leading-[1.2] tracking-tight text-slate-100 sm:text-[2.2rem]">
                {SITE_CONFIG.communityName}
              </h1>
              <p className="mx-auto mt-3 max-w-[36ch] text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
                {SITE_CONFIG.subtitle}
              </p>
            </motion.div>

            {/* 3 Feature Blocks */}
            <motion.section
              aria-label="কমিউনিটির বৈশিষ্ট্য"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.16, ease: smoothEase }}
              className="mt-6 grid grid-cols-3 gap-2.5"
            >
              {SITE_CONFIG.features.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-2 rounded-xl border border-slate-700/60 bg-[#162033]/85 px-2.5 py-2.5 transition-colors duration-150 hover:border-slate-600 hover:bg-[#1a263c]"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-sky-400/25 bg-sky-500/10">
                    <FeatureIcon icon={item.icon} />
                  </div>
                  <div className="min-w-0 leading-tight">
                    <div className="truncate text-[11px] font-semibold text-slate-100 sm:text-xs">
                      {item.topLabel}
                    </div>
                    <div className="truncate text-[11px] font-medium text-sky-300 sm:text-xs">
                      {item.bottomLabel}
                    </div>
                  </div>
                </div>
              ))}
            </motion.section>

            {/* Primary CTA Buttons (Telegram & WhatsApp) */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.28, ease: smoothEase }}
              className="mt-6 space-y-3"
            >
              <motion.a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={SITE_CONFIG.ctaLabel}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.16, ease: smoothEase }}
                className="cta-glow cta-shimmer group flex w-full flex-col items-start justify-center gap-1 rounded-full bg-gradient-to-b from-[#bae6fd] via-[#7dd3fc] to-[#38bdf8] px-4 py-2 text-[#081526] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101726] sm:px-5 sm:py-2.5"
              >
                <span className="relative z-10 ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#091322] text-sky-200 ring-1 ring-white/35 transition-transform duration-150 group-hover:scale-105 sm:ml-2 sm:h-8 sm:w-8">
                  <TelegramPlaneIcon className="h-4 w-4 -translate-x-[1px] translate-y-[0.5px] sm:h-4.5 sm:w-4.5" />
                </span>
                <span
                  aria-hidden="true"
                  className="relative z-10 inline-grid max-w-full px-1 text-[13.5px] font-bold leading-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.45)] min-[390px]:text-[15px] sm:px-2 sm:text-[17px]"
                >
                  <span className="invisible col-start-1 row-start-1 h-0 overflow-hidden whitespace-nowrap select-none">
                    {SITE_CONFIG.whatsappCtaLabel}
                  </span>
                  <span className="col-start-1 row-start-1 flex w-full items-center justify-between whitespace-nowrap">
                    {SITE_CONFIG.ctaLabel.trim().split(/\s+/).map((word, index) => (
                      <span key={`${word}-${index}`}>{word}</span>
                    ))}
                  </span>
                </span>
              </motion.a>

              <motion.a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.16, ease: smoothEase }}
                className="cta-glow cta-shimmer group flex w-full flex-col items-start justify-center gap-1 rounded-full bg-gradient-to-b from-[#bae6fd] via-[#7dd3fc] to-[#38bdf8] px-4 py-2 text-[#081526] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#101726] sm:px-5 sm:py-2.5"
              >
                <span className="relative z-10 ml-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#091322] text-emerald-300 ring-1 ring-white/35 transition-transform duration-150 group-hover:scale-105 sm:ml-2 sm:h-8 sm:w-8">
                  <WhatsAppLogoIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                </span>
                <span className="relative z-10 block w-full whitespace-nowrap px-1 text-left text-[13.5px] font-bold leading-tight drop-shadow-[0_1px_0_rgba(255,255,255,0.45)] min-[390px]:text-[15px] sm:px-2 sm:text-[17px]">
                  {SITE_CONFIG.whatsappCtaLabel}
                </span>
              </motion.a>
            </motion.div>

            {/* Username Copy & Search Fallback Box */}
            <motion.section
              aria-label="ইউজারনেম কপি করে সার্চ দিন"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.32, ease: smoothEase }}
              className="mt-5 rounded-2xl border border-slate-700/60 bg-[#151e30]/85 p-4 sm:p-5"
            >
              <div className="flex items-center gap-1.5 text-xs font-medium text-amber-300/90">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>টেলিগ্রামে জয়েন করতে সমস্যা&nbsp;?</span>
              </div>

              <p className="mt-2 text-[13px] leading-relaxed text-slate-300 sm:text-sm">
                বাটনে ক্লিক করে না ঢুকতে পারলে{' '}
                <span className="font-semibold text-sky-300">
                  {SITE_CONFIG.telegramUsername}
                </span>{' '}
                কপি করুন, তারপর টেলিগ্রামের{' '}
                <strong className="font-semibold text-slate-100">সার্চ বক্সে</strong> পেস্ট করে
                সার্চ দিন&nbsp;।
              </p>

              {/* Username Row + Copy Button */}
              <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-slate-700/70 bg-[#0b111d]/90 p-2 pl-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[12px] font-bold tracking-tight text-slate-100 min-[390px]:text-[13px] sm:text-sm">
                    {SITE_CONFIG.telegramUsername}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyUsername}
                  className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 ${
                    usernameCopied
                      ? 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-200'
                      : 'bg-slate-200 text-slate-900 hover:bg-white active:scale-[0.98]'
                  }`}
                >
                  {usernameCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>কপি হয়েছে</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>কপি</span>
                    </>
                  )}
                </button>
              </div>

              {/* Search Tip */}
              <div className="mt-3 flex items-start gap-2 rounded-xl border border-slate-700/50 bg-[#0e1626]/80 px-3 py-2 text-xs leading-relaxed text-slate-300">
                <Search
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300"
                  aria-hidden="true"
                />
                <p>
                  <span className="font-semibold text-amber-300/90">টিপস&nbsp;:</span> টেলিগ্রামে
                  ঢুকে সার্চে{' '}
                  <span className="font-medium text-slate-100">
                    {SITE_CONFIG.telegramUsername}
                  </span>{' '}
                  লিখলেই চ্যানেল পাবেন&nbsp;।
                </p>
              </div>
            </motion.section>

            {/* FAQ Accordion Box */}
            <motion.section
              aria-label="সাধারণ প্রশ্নোত্তর"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.38, ease: smoothEase }}
              className="mt-5 rounded-2xl border border-slate-700/60 bg-[#141d2e]/80 p-2.5"
            >
              <div className="space-y-2">
                {SITE_CONFIG.faqs.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className={`overflow-hidden rounded-xl border bg-[#192338]/85 transition-colors duration-150 ${
                        isOpen
                          ? 'border-sky-400/50'
                          : 'border-slate-700/60 hover:border-slate-600'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        className="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[15px] font-medium text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-sky-400"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-sky-300' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key="faq-content"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: smoothEase }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-slate-700/60 px-4 py-3 text-sm leading-relaxed text-slate-300">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.section>

            {/* Footer Legal Links & Independent Notice */}
            <footer className="mt-6 border-t border-slate-800/80 pt-4 text-center">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() => setLegalTab('privacy')}
                  className="min-h-[36px] px-1 transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  প্রাইভেসি পলিসি
                </button>
                <span aria-hidden="true" className="text-slate-600">
                  |
                </span>
                <button
                  type="button"
                  onClick={() => setLegalTab('terms')}
                  className="min-h-[36px] px-1 transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  টার্মস অফ সার্ভিস
                </button>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                {SITE_CONFIG.copyrightText}
              </p>
            </footer>
          </motion.div>
        </main>

        <LegalModal activeTab={legalTab} onClose={() => setLegalTab(null)} />
      </div>
    </MotionConfig>
  );
}
