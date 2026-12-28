import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Link2,
  MessageSquare,
  MessageSquareMore,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { MotionConfig, motion } from 'motion/react';
import { useState } from 'react';
import mobileBg from './assets/images/violet_glass_ribbon_bg_1798491586782.jpg';
import wideBg from './assets/images/violet_glass_ribbon_wide_1798491587882.jpg';
import {
  HexBrandMark,
  PointerHandIcon,
  TelegramPlaneIcon,
  WhatsAppIcon,
} from './components/BrandMark';
import { LegalModal, type LegalTab } from './components/LegalModal';
import { SITE_CONFIG } from './config';

const smoothEase = [0.16, 1, 0.3, 1] as const;

export default function App() {
  const [legalTab, setLegalTab] = useState<LegalTab>(null);

  const scrollToChannels = () => {
    const el = document.getElementById('channels');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#050814] text-slate-100 selection:bg-violet-500/35 selection:text-white">
        {/* Fixed responsive abstract 3D glass ribbon background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050814]"
        >
          <img
            src={mobileBg}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-right opacity-95 md:hidden"
          />
          <img
            src={wideBg}
            alt=""
            referrerPolicy="no-referrer"
            className="hidden h-full w-full object-cover object-right opacity-90 md:block"
          />
          {/* Measured dark scrim to keep all text and cards crisp */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#050814]/55 via-[#050814]/25 to-[#050814]/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050814]/70 via-transparent to-transparent" />
        </div>

        {/* Main Content Stack */}
        <div className="relative z-10 flex min-h-[100dvh] flex-col">
          {/* Floating Top Pill Header */}
          <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
            <div className="glass-pill-header mx-auto flex max-w-md items-center justify-between gap-2.5 rounded-full px-2.5 py-2 sm:max-w-3xl sm:px-4 sm:py-2.5">
              <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
                <div className="shrink-0">
                  <HexBrandMark className="h-10 w-10 sm:h-11 sm:w-11" />
                </div>
                <div className="flex min-w-0 flex-col items-start">
                  <span className="max-w-full truncate text-left text-[15px] font-bold leading-tight tracking-tight text-white sm:text-base">
                    অফিসিয়াল কমিউনিটি
                  </span>
                </div>
              </div>

              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-header-join inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-bold text-white transition-transform duration-150 hover:scale-[1.03] active:scale-[0.97] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-[15px]"
              >
                <TelegramPlaneIcon className="h-4 w-4 shrink-0" />
                <span>জয়েন</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </header>

          {/* HERO SECTION */}
          <section className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 pb-8 pt-6 text-center sm:max-w-2xl sm:px-6 sm:pt-10 lg:pt-12">
            {/* Orbital Centerpiece Emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: smoothEase }}
              className="relative flex h-[240px] w-[260px] items-center justify-center sm:h-[280px] sm:w-[320px]"
            >
              {/* Concentric ambient glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-48 w-48 rounded-full bg-violet-500/20 blur-3xl sm:h-56 sm:w-56"
              />

              {/* Concentric orbit rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[228px] w-[228px] rounded-full border border-white/10 sm:h-[268px] sm:w-[268px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[176px] w-[176px] rounded-full border border-white/12 sm:h-[208px] sm:w-[208px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[132px] w-[132px] rounded-full border border-white/15 bg-gradient-to-b from-slate-700/35 to-indigo-950/35 backdrop-blur-md sm:h-[154px] sm:w-[154px]"
              />

              {/* Central Hexagonal Brand Mark */}
              <div className="relative z-10 rounded-full p-1 shadow-[0_0_50px_rgba(96,165,250,0.22)]">
                <HexBrandMark className="h-[106px] w-[106px] sm:h-[124px] sm:w-[124px]" />
              </div>

              {/* 5 Orbiting Glass Icon Tiles matching screenshot positions */}
              <div className="orbit-tile float-slow absolute -top-0.5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-2xl text-[#eab366] sm:h-12 sm:w-12">
                <Link2 className="h-5 w-5" />
              </div>

              <div className="orbit-tile float-alt absolute left-1 top-10 flex h-12 w-12 items-center justify-center rounded-2xl text-[#c4b5fd] sm:left-3 sm:h-14 sm:w-14">
                <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              <div className="orbit-tile float-slow absolute right-1 top-12 flex h-12 w-12 items-center justify-center rounded-2xl text-[#f3dfb0] sm:right-3 sm:h-14 sm:w-14">
                <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              <div className="orbit-tile float-slow absolute bottom-5 left-2.5 flex h-12 w-12 items-center justify-center rounded-2xl text-[#6ee7b7] sm:bottom-6 sm:left-5 sm:h-14 sm:w-14">
                <Zap className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              <div className="orbit-tile float-alt absolute bottom-6 right-2 flex h-12 w-12 items-center justify-center rounded-2xl text-[#5eead4] sm:bottom-7 sm:right-4 sm:h-14 sm:w-14">
                <ShieldCheck className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
            </motion.div>

            {/* Display Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: smoothEase }}
              className="mt-5 text-[2.45rem] font-bold leading-[1.18] tracking-tight text-white sm:mt-6 sm:text-[3.5rem]"
            >
              <span className="block">আমাদের চ্যানেলে</span>
              <span className="block">
                <span className="text-[#dbe4ff]">জয়েন </span>
                <span className="gold-text-gradient">করুন</span>
              </span>
            </motion.h1>

            {/* Stacked Hero Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: smoothEase }}
              className="mt-8 w-full max-w-md space-y-4 sm:mt-9"
            >
              {/* Primary Telegram CTA */}
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-hero-telegram group relative flex w-full items-center justify-between gap-3 rounded-[22px] px-3.5 py-3.5 text-white transition-transform duration-150 hover:scale-[1.015] active:scale-[0.985] sm:px-4 sm:py-4"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] border border-white/20 bg-white/15 shadow-inner sm:h-13 sm:w-13">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1.5 rounded-[19px] border border-dashed border-white/20"
                    />
                    <TelegramPlaneIcon className="h-6 w-6 -translate-x-0.5 text-white" />
                  </div>
                  <span className="text-left text-[1.15rem] font-bold leading-snug text-white sm:text-[1.25rem]">
                    টেলিগ্রামে জয়েন করুন
                  </span>
                </div>
                <div className="shrink-0 pr-0.5">
                  <PointerHandIcon className="h-8 w-8 sm:h-9 sm:w-9" />
                </div>
              </a>

              {/* Secondary WhatsApp CTA */}
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-hero-whatsapp group relative flex w-full items-center justify-between gap-3 rounded-[22px] px-3.5 py-3.5 text-white transition-transform duration-150 hover:scale-[1.015] active:scale-[0.985] sm:px-4 sm:py-4"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] border border-emerald-400/30 bg-emerald-500/15 shadow-inner sm:h-13 sm:w-13">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1.5 rounded-[19px] border border-dashed border-emerald-400/20"
                    />
                    <WhatsAppIcon className="h-6 w-6 text-emerald-400" />
                  </div>
                  <span className="text-left text-[1.1rem] font-bold leading-snug text-white sm:text-[1.2rem]">
                    Whatsapp চ্যানেল জয়েন করুন
                  </span>
                </div>
                <div className="shrink-0 pr-0.5">
                  <PointerHandIcon className="h-8 w-8 sm:h-9 sm:w-9" />
                </div>
              </a>
            </motion.div>

            {/* Helpful Telegram fallback note */}
            <div className="mt-5 flex w-full max-w-md items-start gap-2.5 px-1 text-left">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
              <p className="text-[13.5px] font-medium leading-relaxed text-slate-200/95 sm:text-[14.5px]">
                যদি আপনার মোবাইলে Telegram না থাকে, Whatsapp-এ জয়েন করুন&nbsp;— ওইখানে ও সব পেয়ে যাবেন&nbsp;।
              </p>
            </div>
          </section>

          {/* SECTION 2: CHOOSE YOUR CHANNEL */}
          <section
            id="channels"
            className="mx-auto w-full max-w-md scroll-mt-20 px-4 py-12 sm:max-w-5xl sm:px-6 sm:py-16"
          >
            <div className="mb-8 text-center sm:mb-10 sm:text-left">
              <button
                type="button"
                onClick={scrollToChannels}
                className="mb-8 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-sky-300 transition-colors hover:text-white"
              >
                <span>নিচে দেখুন</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              <div className="text-left">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#eab366]">
                  CHOOSE YOUR CHANNEL
                </p>
                <h2 className="mt-3 text-[2rem] font-bold leading-[1.2] tracking-tight text-white sm:text-[2.6rem]">
                  আপনার পছন্দের চ্যানেল বেছে নিন
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                  দুটি ভিন্ন প্ল্যাটফর্ম, একই অফিসিয়াল কমিউনিটি&nbsp;।
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
              {/* Telegram Channel Card */}
              <div className="glass-section-card flex flex-col justify-between rounded-[28px] p-6 sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="card-icon-box flex h-13 w-13 items-center justify-center rounded-2xl text-[#67e8f9]">
                      <TelegramPlaneIcon className="h-6 w-6 -translate-x-0.5" />
                    </div>
                    <span className="pt-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      TELEGRAM
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-white sm:text-[1.65rem]">
                    টেলিগ্রাম চ্যানেল
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                    দ্রুত আপডেট ও কমিউনিটির সঙ্গে যুক্ত থাকতে Telegram-এ জয়েন করুন&nbsp;।
                  </p>
                </div>

                <a
                  href={SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-fit items-center gap-2 text-[15.5px] font-bold text-[#a5b4fc] transition-colors hover:text-[#c7d2fe]"
                >
                  <span>টেলিগ্রাম খুলুন</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </a>
              </div>

              {/* WhatsApp Channel Card */}
              <div className="glass-section-card flex flex-col justify-between rounded-[28px] p-6 sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="card-icon-box flex h-13 w-13 items-center justify-center rounded-2xl text-emerald-400">
                      <WhatsAppIcon className="h-6 w-6" />
                    </div>
                    <span className="pt-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                      WHATSAPP
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-bold text-white sm:text-[1.65rem]">
                    Whatsapp চ্যানেল
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                    আপনার মোবাইলেই আমাদের সব আপডেট পেতে Whatsapp চ্যানেলে জয়েন করুন&nbsp;।
                  </p>
                </div>

                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex w-fit items-center gap-2 text-[15.5px] font-bold text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  <span>Whatsapp খুলুন</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>
          </section>

          {/* SECTION 3: WHY CHOOSE US */}
          <section className="mx-auto w-full max-w-md px-4 py-12 sm:max-w-5xl sm:px-6 sm:py-16">
            <div className="mb-8 text-left sm:mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#eab366]">
                WHY JOIN US
              </p>
              <h2 className="mt-3 text-[2rem] font-bold leading-[1.2] tracking-tight text-white sm:text-[2.6rem]">
                সহজ জয়েন, প্রিমিয়াম অভিজ্ঞতা
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                আপনার সুবিধামতো প্ল্যাটফর্ম বেছে নিন&nbsp;।
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
              {/* Feature Card 01 */}
              <div className="glass-section-card rounded-[28px] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="card-icon-box flex h-13 w-13 items-center justify-center rounded-2xl text-[#c4b5fd]">
                    <MessageSquareMore className="h-6 w-6" />
                  </div>
                  <span className="pt-1 font-mono text-sm font-semibold tabular-nums text-slate-400/80">
                    01
                  </span>
                </div>
                <h3 className="mt-7 text-[1.4rem] font-bold text-white">
                  এক জায়গায় সব আপডেট
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-300">
                  Telegram ও WhatsApp&nbsp;— আপনার পছন্দের চ্যানেল থেকে একসঙ্গে আপডেট পান&nbsp;।
                </p>
              </div>

              {/* Feature Card 02 */}
              <div className="glass-section-card rounded-[28px] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="card-icon-box flex h-13 w-13 items-center justify-center rounded-2xl text-[#67e8f9]">
                    <Zap className="h-6 w-6" />
                  </div>
                  <span className="pt-1 font-mono text-sm font-semibold tabular-nums text-slate-400/80">
                    02
                  </span>
                </div>
                <h3 className="mt-7 text-[1.4rem] font-bold text-white">
                  সহজ ও দ্রুত জয়েন
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-300">
                  একটি বাটনে ক্লিক করলেই নতুন উইন্ডোতে আপনার চ্যানেল খুলে যাবে&nbsp;।
                </p>
              </div>

              {/* Feature Card 03 */}
              <div className="glass-section-card rounded-[28px] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="card-icon-box flex h-13 w-13 items-center justify-center rounded-2xl text-[#eab366]">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <span className="pt-1 font-mono text-sm font-semibold tabular-nums text-slate-400/80">
                    03
                  </span>
                </div>
                <h3 className="mt-7 text-[1.4rem] font-bold text-white">
                  আপনার পছন্দ, আপনার নিয়ন্ত্রণ
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-slate-300">
                  যেটি আপনার কাছে সুবিধাজনক, সেই প্ল্যাটফর্ম থেকেই আমাদের সঙ্গে থাকুন&nbsp;।
                </p>
              </div>
            </div>
          </section>

          {/* SECTION 4: READY TO JOIN CTA BANNER */}
          <section className="mx-auto w-full max-w-md px-4 pb-12 pt-4 sm:max-w-5xl sm:px-6 sm:pb-16">
            <div className="cta-bottom-card rounded-[30px] px-6 py-10 text-center sm:px-10 sm:py-14">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#eab366]">
                READY TO JOIN?
              </p>
              <h2 className="mt-3 break-words text-[1.85rem] font-bold leading-snug tracking-tight text-white sm:text-[2.6rem]">
                আমাদের সঙ্গে থাকুন
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                আপনার পছন্দের চ্যানেল বেছে নিয়ে আজই জয়েন করুন&nbsp;।
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={scrollToChannels}
                  className="cta-bottom-button inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl px-8 py-4 text-[1.05rem] font-bold text-white transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>চ্যানেল বেছে নিন</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </section>

          {/* FOOTER */}
          <footer className="mx-auto w-full max-w-md border-t border-white/10 px-4 pb-8 pt-6 sm:max-w-5xl sm:px-6">
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                <span>উপরে যান</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-6 text-center text-xs text-slate-400">
              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setLegalTab('privacy')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  প্রাইভেসি পলিসি
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => setLegalTab('terms')}
                  className="cursor-pointer transition-colors hover:text-white"
                >
                  টার্মস অফ সার্ভিস
                </button>
              </div>
              <p className="mt-2.5 text-[12.5px] text-slate-400/90">
                {SITE_CONFIG.copyrightText}
              </p>
            </div>
          </footer>
        </div>

        <LegalModal activeTab={legalTab} onClose={() => setLegalTab(null)} />
      </div>
    </MotionConfig>
  );
}
