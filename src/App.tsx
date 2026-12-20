import {
  ArrowDown,
  LayoutGrid,
  MessageSquareMore,
  Send,
  Smartphone,
  Wifi,
  Zap,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import centerEmblemImg from './assets/images/sapphire_emblem_glass_1797781199861.jpg';
import darkBackdropImg from './assets/images/indigo_slate_backdrop_1797781200218.jpg';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { SITE_CONFIG } from './config';

function TelegramPlaneIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M21.44 3.49a1.25 1.25 0 0 0-1.3-.18L2.97 10.42c-.93.39-.9 1.72.05 2.06l4.41 1.56 1.71 5.14c.27.82 1.32 1.02 1.88.36l2.58-3.03 4.69 3.43c.72.53 1.74.14 1.93-.74l2.42-14.37a1.25 1.25 0 0 0-.2-1.34ZM9.45 14.33l-.83 3.24-.97-3.03 9.71-6.51-7.91 6.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 5.5a10.2 10.2 0 0 0-8.8 15.35L5.8 26.2l5.4-1.4A10.2 10.2 0 1 0 16 5.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M13.28 11.4c-.2-.45-.41-.46-.6-.47h-.51c-.18 0-.47.07-.71.33-.24.27-.93.9-.93 2.2 0 1.3.95 2.55 1.08 2.72.13.18 1.83 2.93 4.52 3.99 2.24.88 2.7.7 3.18.66.49-.05 1.57-.64 1.79-1.26.22-.62.22-1.15.16-1.26-.07-.11-.25-.18-.51-.31-.27-.13-1.57-.78-1.81-.86-.25-.09-.43-.13-.6.13-.18.27-.69.86-.85 1.04-.15.18-.31.2-.58.07-.27-.13-1.12-.41-2.14-1.32-.79-.7-1.32-1.57-1.48-1.83-.15-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.13-.15.18-.27.27-.44.09-.18.04-.33-.02-.47-.07-.13-.59-1.45-.83-1.97Z"
        fill="currentColor"
      />
    </svg>
  );
}

function VerifiedBadgeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="verified-seal-grad" x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#1d9bf0" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>
      <path
        d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34Z"
        fill="url(#verified-seal-grad)"
      />
      <path
        d="m8.9 12.25 2.1 2.15 4.25-4.55"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BrandEmblem({
  sizeClass,
  imgFailed,
  onError,
  alt,
}: {
  sizeClass: string;
  imgFailed: boolean;
  onError: () => void;
  alt: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-full bg-[#0b1120] ${sizeClass}`}
    >
      {!imgFailed ? (
        <img
          src={centerEmblemImg}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={onError}
          className="h-full w-full scale-[1.08] object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#172544] to-[#0b1120] text-sky-300">
          <TelegramPlaneIcon className="h-1/2 w-1/2 -translate-x-0.5 translate-y-0.5" />
        </div>
      )}
    </div>
  );
}

const smoothEase = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
  const [emblemFailed, setEmblemFailed] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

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
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="indigo-slate-canvas relative flex min-h-[100dvh] w-full flex-col items-center overflow-x-hidden px-3 py-2.5 sm:justify-center sm:px-6 sm:py-6">
        {/* Refined midnight indigo architectural backdrop */}
        {!backdropFailed && (
          <img
            src={darkBackdropImg}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBackdropFailed(true)}
            className="pointer-events-none fixed inset-0 h-full w-full object-cover opacity-70"
          />
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#070b15]/55 via-[#080d1a]/42 to-[#050914]/78"
        />

        <div className="relative z-10 flex w-full max-w-[440px] flex-1 flex-col gap-3 sm:flex-none sm:gap-4">
          {/* Top Rounded Glass Header Bar */}
          <motion.header
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: smoothEase }}
            className="glass-topbar flex shrink-0 items-center justify-between gap-2.5 rounded-full px-3 py-2 backdrop-blur-md sm:px-3.5 sm:py-2.5"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <div className="shrink-0 rounded-full ring-1 ring-sky-300/30">
                <BrandEmblem
                  sizeClass="h-10.5 w-10.5 sm:h-11.5 sm:w-11.5"
                  imgFailed={emblemFailed}
                  onError={() => setEmblemFailed(true)}
                  alt={SITE_CONFIG.communityName}
                />
              </div>

              <div className="min-w-0 flex-1 leading-tight">
                <div className="truncate text-[14px] font-bold text-sky-300 sm:text-[15px]">
                  {SITE_CONFIG.headerTitle}
                </div>
                <button
                  type="button"
                  onClick={handleCopyUsername}
                  title="ইউজারনেম কপি করতে ক্লিক করুন"
                  className="mt-0.5 flex max-w-full items-center gap-1 truncate text-left text-[12px] font-medium text-slate-300/90 transition-colors hover:text-sky-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 sm:text-[12.5px]"
                >
                  {copied ? (
                    <>
                      <span>কপি হয়েছে</span>
                      <VerifiedBadgeIcon className="h-3.5 w-3.5 shrink-0 drop-shadow-[0_1px_4px_rgba(56,189,248,0.45)]" />
                    </>
                  ) : (
                    <span className="truncate">{SITE_CONFIG.telegramUsername}</span>
                  )}
                </button>
              </div>
            </div>

            <motion.a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.16, ease: smoothEase }}
              className="btn-join-pill inline-flex h-9.5 shrink-0 items-center gap-1.5 rounded-full px-4 text-[13.5px] font-bold text-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120] sm:h-10 sm:px-4 sm:text-sm"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 ring-1 ring-white/45">
                <TelegramPlaneIcon className="h-3.5 w-3.5 -translate-x-[0.5px] translate-y-[0.5px] text-white" />
              </span>
              <span>{SITE_CONFIG.headerJoinLabel}</span>
            </motion.a>
          </motion.header>

          {/* Main Glass Card */}
          <motion.main
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05, ease: smoothEase }}
            className="glass-main-card relative flex flex-1 flex-col overflow-hidden rounded-[28px] px-4 pt-6 pb-4 backdrop-blur-md sm:flex-none sm:rounded-[30px] sm:px-6 sm:pt-9 sm:pb-6"
          >
            {/* Subtle top glass edge highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-200/35 to-transparent"
            />

            {/* Vertically centered hero content group on tall screens */}
            <div className="my-auto flex flex-col py-2 sm:py-0">
              {/* Hero Emblem Cluster with 6 Symmetrical Accent Icons */}
              <motion.section
                aria-label="কমিউনিটি ব্র্যান্ড আইকন"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1, ease: smoothEase }}
                className="relative mx-auto flex h-[154px] w-full max-w-[350px] items-center justify-center sm:h-[178px] sm:max-w-[360px]"
              >
                {/* Left Outer Upper: Sky Send */}
                <div
                  aria-hidden="true"
                  className="icon-float-a absolute top-3.5 left-2 flex h-9.5 w-9.5 items-center justify-center rounded-full border border-sky-400/45 bg-[#0e1930]/90 text-sky-300 shadow-[0_0_16px_rgba(56,189,248,0.16)] sm:top-4 sm:left-3 sm:h-10.5 sm:w-10.5"
                >
                  <Send className="h-4 w-4 -translate-x-[0.5px] translate-y-[0.5px] sm:h-4.5 sm:w-4.5" />
                </div>

                {/* Left Inner Mid: Blue Wifi */}
                <div
                  aria-hidden="true"
                  className="icon-float-b absolute top-1/2 left-[56px] flex h-9.5 w-9.5 -translate-y-1/2 items-center justify-center rounded-full border border-blue-400/45 bg-[#0d172e]/90 text-blue-300 shadow-[0_0_16px_rgba(96,165,250,0.16)] sm:left-[64px] sm:h-10.5 sm:w-10.5"
                >
                  <Wifi className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                </div>

                {/* Left Outer Lower: Indigo Apps Grid */}
                <div
                  aria-hidden="true"
                  className="icon-float-b absolute bottom-3.5 left-2 flex h-9.5 w-9.5 items-center justify-center rounded-full border border-indigo-400/45 bg-[#121530]/90 text-indigo-300 shadow-[0_0_16px_rgba(129,140,248,0.18)] sm:bottom-4 sm:left-3 sm:h-10.5 sm:w-10.5"
                >
                  <LayoutGrid className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                </div>

                {/* Center Glowing Emblem with Concentric Rings */}
                <div className="emblem-float relative flex items-center justify-center">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-3 rounded-full border border-slate-300/14 sm:-inset-3.5"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1.5 rounded-full border border-sky-300/22"
                  />
                  <div className="hero-emblem-ring rounded-full p-1">
                    <BrandEmblem
                      sizeClass="h-[110px] w-[110px] sm:h-[126px] sm:w-[126px]"
                      imgFailed={emblemFailed}
                      onError={() => setEmblemFailed(true)}
                      alt={`${SITE_CONFIG.communityName} লোগো`}
                    />
                  </div>
                </div>

                {/* Right Inner Mid: Teal Chat */}
                <div
                  aria-hidden="true"
                  className="icon-float-a absolute top-1/2 right-[56px] flex h-9.5 w-9.5 -translate-y-1/2 items-center justify-center rounded-full border border-teal-400/40 bg-[#0b1c26]/90 text-teal-300 shadow-[0_0_16px_rgba(45,212,191,0.14)] sm:right-[64px] sm:h-10.5 sm:w-10.5"
                >
                  <MessageSquareMore className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                </div>

                {/* Right Outer Upper: Slate Smartphone */}
                <div
                  aria-hidden="true"
                  className="icon-float-b absolute top-3.5 right-2 flex h-9.5 w-9.5 items-center justify-center rounded-full border border-slate-400/45 bg-[#141c2f]/90 text-slate-200 shadow-[0_0_16px_rgba(148,163,184,0.14)] sm:top-4 sm:right-3 sm:h-10.5 sm:w-10.5"
                >
                  <Smartphone className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                </div>

                {/* Right Outer Lower: Amber Lightning */}
                <div
                  aria-hidden="true"
                  className="icon-float-a absolute right-2 bottom-3.5 flex h-9.5 w-9.5 items-center justify-center rounded-full border border-amber-400/40 bg-[#1e1a18]/90 text-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.14)] sm:right-3 sm:bottom-4 sm:h-10.5 sm:w-10.5"
                >
                  <Zap className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                </div>
              </motion.section>

              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.16, ease: smoothEase }}
                className="mt-3.5 text-center sm:mt-4"
              >
                <h1 className="text-balance bg-gradient-to-b from-[#f0f9ff] to-[#93c5fd] bg-clip-text text-[1.76rem] font-bold leading-[1.22] tracking-tight text-transparent drop-shadow-[0_2px_16px_rgba(96,165,250,0.18)] min-[390px]:text-[1.92rem] sm:text-[2.1rem]">
                  {SITE_CONFIG.heroHeading}
                </h1>

                {/* Subtle Instruction Cue */}
                <div className="mt-3 flex justify-center sm:mt-3.5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-[#101a32]/90 px-4 py-1.5 text-[13.5px] font-semibold text-sky-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:text-[14.5px]">
                    <ArrowDown className="h-4 w-4 text-sky-300" aria-hidden="true" />
                    <span>{SITE_CONFIG.instructionLabel}</span>
                  </span>
                </div>
              </motion.div>

              {/* Primary Glossy Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.22, ease: smoothEase }}
                className="mt-6 space-y-4 sm:mt-7"
              >
                {/* Telegram Button */}
                <motion.a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.018 }}
                  whileTap={{ scale: 0.978 }}
                  transition={{ duration: 0.16, ease: smoothEase }}
                  className="btn-telegram-glossy cta-sheen group flex w-full flex-col items-center justify-center gap-1.5 rounded-[26px] px-4 py-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120] sm:rounded-[28px] sm:px-5 sm:py-3.5"
                >
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/16 ring-1 ring-white/55 transition-transform duration-150 group-hover:scale-105 sm:h-11 sm:w-11">
                    <TelegramPlaneIcon className="h-5 w-5 -translate-x-[1px] translate-y-[0.5px] text-white sm:h-5.5 sm:w-5.5" />
                  </span>
                  <span className="relative z-10 block whitespace-nowrap text-center text-[19px] font-bold leading-snug tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)] min-[390px]:text-[21px] sm:text-[22px]">
                    {SITE_CONFIG.ctaLabel}
                  </span>
                </motion.a>

                {/* WhatsApp Button */}
                <motion.a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.018 }}
                  whileTap={{ scale: 0.978 }}
                  transition={{ duration: 0.16, ease: smoothEase }}
                  className="btn-whatsapp-glossy cta-sheen group flex w-full flex-col items-center justify-center gap-1.5 rounded-[26px] px-4 py-3 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1120] sm:rounded-[28px] sm:px-5 sm:py-3.5"
                >
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/16 ring-1 ring-white/55 transition-transform duration-150 group-hover:scale-105 sm:h-11 sm:w-11">
                    <WhatsAppIcon className="h-5.5 w-5.5 text-white sm:h-6 sm:w-6" />
                  </span>
                  <span className="relative z-10 block whitespace-nowrap text-center text-[17.5px] font-bold leading-snug tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)] min-[390px]:text-[19.5px] sm:text-[20.5px]">
                    {SITE_CONFIG.whatsappCtaLabel}
                  </span>
                </motion.a>
              </motion.div>

              {/* Subtle Username Copy Notice when clicked from top bar */}
              {copied && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-3 flex items-center justify-center gap-1.5 text-xs font-medium text-sky-200"
                >
                  <VerifiedBadgeIcon className="h-4 w-4 shrink-0 drop-shadow-[0_1px_4px_rgba(56,189,248,0.45)]" />
                  <span>{SITE_CONFIG.telegramUsername} কপি হয়েছে</span>
                </div>
              )}
            </div>

            {/* Discreet Legal Footer */}
            <footer className="mt-auto border-t border-slate-700/50 pt-3 text-center sm:mt-6 sm:pt-3.5">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-[11px] text-slate-400">
                <button
                  type="button"
                  onClick={() => setLegalTab('privacy')}
                  className="min-h-[30px] px-1 transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  প্রাইভেসি পলিসি
                </button>
                <span aria-hidden="true" className="text-slate-600">
                  |
                </span>
                <button
                  type="button"
                  onClick={() => setLegalTab('terms')}
                  className="min-h-[30px] px-1 transition-colors hover:text-sky-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  টার্মস অফ সার্ভিস
                </button>
              </div>
              <p className="mt-0.5 text-[10px] text-slate-500">
                {SITE_CONFIG.copyrightText}
              </p>
            </footer>
          </motion.main>
        </div>

        <LegalModal activeTab={legalTab} onClose={() => setLegalTab(null)} />
      </div>
    </MotionConfig>
  );
}
