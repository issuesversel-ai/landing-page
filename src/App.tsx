import {
  ChevronRight,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { SITE_CONFIG } from './config';

function VerifiedBadgeIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="verified-grad" x1="4" y1="3" x2="20" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
      </defs>
      <path
        d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19-3.67.88-3.33 2.19-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91c-1.31.67-2.2 1.91-2.2 3.34s.89 2.67 2.2 3.34c-.46 1.39-.21 2.9.8 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.45 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34Z"
        fill="url(#verified-grad)"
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

const smoothEase = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [legalTab, setLegalTab] = useState<LegalTab>(null);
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
      }, 1800);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="tiktok-hub-canvas relative min-h-[100dvh] w-full text-slate-100 flex flex-col justify-between selection:bg-sky-500/30 selection:text-sky-200 px-3 py-3 sm:px-6 sm:py-8">
        
        {/* Background ambient glowing orbs */}
        <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[450px] w-full max-w-5xl bg-gradient-to-b from-sky-500/10 via-indigo-500/5 to-transparent blur-3xl" />

        {/* Top Header Bar */}
        <header className="relative z-20 mx-auto w-full max-w-md">
          <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-5 sm:py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-start">
                <div className="flex items-center gap-1 text-sm font-bold text-white">
                  <span>{SITE_CONFIG.communityName}</span>
                  <VerifiedBadgeIcon className="h-3.5 w-3.5 shrink-0" />
                </div>
                <button
                  type="button"
                  onClick={handleCopyUsername}
                  aria-label="ইউজারনেম কপি করুন"
                  className={`mt-0.5 cursor-pointer text-left text-xs font-medium transition-opacity hover:opacity-80 active:opacity-60 ${
                    copied ? 'text-emerald-400' : 'text-white'
                  }`}
                >
                  {copied ? 'কপি হয়েছে' : SITE_CONFIG.telegramUsername}
                </button>
                <div className="mt-1 text-[10px] font-semibold tracking-wider text-blue-400">
                  CHANNEL
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Card Container */}
        <main className="relative z-10 mx-auto my-auto w-full max-w-md py-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: smoothEase }}
            className="glass-panel relative overflow-hidden rounded-[32px] p-6 text-center sm:p-8 shadow-2xl"
          >
            {/* Top accent line */}
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500" />

            {/* Central Icon Emblem */}
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500/20 via-indigo-500/20 to-purple-500/20 border border-white/10 shadow-inner">
              <ShieldCheck className="h-10 w-10 text-sky-400" />
            </div>

            {/* Heading & Subtitle */}
            <h1 className="mt-5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              অফিসিয়াল কমিউনিটি চ্যানেল
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-sky-300 sm:text-[15px]">
              নিয়মিত আপডেট ও প্রয়োজনীয় তথ্য পেতে নিচের যেকোনো একটি চ্যানেলে যুক্ত থাকুন
            </p>

            {/* Dual Action Buttons */}
            <div className="mt-7 space-y-3.5">
              
              {/* Telegram CTA */}
              <motion.a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.16 }}
                className="btn-tiktok-primary group flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-white shadow-lg ring-1 ring-white/15 sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 shadow-inner ring-1 ring-white/25">
                    <Send className="h-4.5 w-4.5 -translate-x-0.5 translate-y-0.5 text-white" />
                  </div>
                  <span className="text-left text-[15px] font-bold leading-snug tracking-normal text-white sm:text-[16.5px]">
                    টেলিগ্রামে জয়েন হতে ক্লিক করুন
                  </span>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-white/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white" />
              </motion.a>

              {/* WhatsApp CTA */}
              <motion.a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.16 }}
                className="btn-whatsapp-pro group flex w-full items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-white shadow-lg ring-1 ring-white/15 sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 shadow-inner ring-1 ring-white/25">
                    <MessageCircle className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-left text-[15px] font-bold leading-snug tracking-normal text-white sm:text-[16.5px]">
                    হোয়াটসঅ্যাপে জয়েন হতে ক্লিক করুন
                  </span>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-white/80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white" />
              </motion.a>

            </div>

          </motion.div>
        </main>

        {/* Footer */}
        <footer className="relative z-20 mx-auto w-full max-w-md pt-3 text-center text-xs text-slate-400">
          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setLegalTab('privacy')}
              className="transition-colors hover:text-white"
            >
              প্রাইভেসি পলিসি
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => setLegalTab('terms')}
              className="transition-colors hover:text-white"
            >
              টার্মস অফ সার্ভিস
            </button>
          </div>
          <div className="mt-1.5 text-[11px] text-slate-500">{SITE_CONFIG.copyrightText}</div>
        </footer>

        <LegalModal activeTab={legalTab} onClose={() => setLegalTab(null)} />
      </div>
    </MotionConfig>
  );
}
