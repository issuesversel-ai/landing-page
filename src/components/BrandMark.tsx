import { useId } from 'react';

/**
 * Hexagonal glowing brand mark inspired by the reference emblem:
 * cyan-to-violet hexagonal ring, three rounded horizontal bars with dot terminals,
 * and a sleek diagonal warm-gold slash.
 */
export function HexBrandMark({ className = 'h-10 w-10' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const ringGradId = `hex-ring-${uid}`;
  const barGradId = `hex-bar-${uid}`;
  const goldGradId = `hex-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={ringGradId} x1="12" y1="8" x2="88" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="48%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
        <linearGradient id={barGradId} x1="28" y1="30" x2="72" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#99f6e4" />
          <stop offset="50%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#c4b5fd" />
        </linearGradient>
        <linearGradient id={goldGradId} x1="32" y1="72" x2="68" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f5e1b8" />
          <stop offset="50%" stopColor="#e2bc76" />
          <stop offset="100%" stopColor="#c5974f" />
        </linearGradient>
      </defs>

      {/* Outer subtle dark ring */}
      <circle cx="50" cy="50" r="46" fill="rgba(12, 17, 34, 0.85)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />

      {/* Inner glowing hexagon */}
      <path
        d="M50 13 82 31.5v37L50 87 18 68.5v-37L50 13Z"
        fill="#0b1224"
        stroke={`url(#${ringGradId})`}
        strokeWidth="4.2"
        strokeLinejoin="round"
      />

      {/* Three horizontal bars */}
      <rect x="31" y="34.5" width="38" height="6" rx="3" fill={`url(#${barGradId})`} />
      <rect x="36" y="47" width="33" height="6" rx="3" fill={`url(#${barGradId})`} />
      <rect x="31" y="59.5" width="38" height="6" rx="3" fill={`url(#${barGradId})`} />

      {/* Terminal dots */}
      <circle cx="31" cy="49.8" r="3.1" fill="#c084fc" />
      <circle cx="69" cy="37.5" r="2.8" fill="#67e8f9" />
      <circle cx="69" cy="62.5" r="2.8" fill="#a78bfa" />

      {/* Diagonal warm gold slash */}
      <line
        x1="34"
        y1="67"
        x2="66"
        y2="32"
        stroke={`url(#${goldGradId})`}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Filled Telegram paper-plane icon matching the reference */
export function TelegramPlaneIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M21.9 4.6c.3-1.2-.8-2.2-1.9-1.7L2.6 10.1c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 1.7 5.3c.3 1 1.6 1.2 2.2.4l2.5-2.9 4.6 3.4c.9.6 2.1.1 2.3-.9L21.9 4.6ZM8.8 13.5l8.7-5.6c.2-.1.4.2.2.3l-7.2 6.6-.3 3.1-1.4-4.4Z" />
    </svg>
  );
}

/** Clean WhatsApp chat-bubble & handset outline icon matching the reference */
export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.5 11.7a8.5 8.5 0 0 1-12.5 7.5L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.5Z" />
      <path d="M9.6 8.9c-.2-.5-.4-.5-.6-.5h-.5c-.2 0-.5.1-.7.4-.2.3-.8.8-.8 1.9 0 1.1.8 2.2.9 2.3.1.1 1.6 2.5 3.9 3.4 1.9.8 2.3.6 2.7.6.4-.1 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1-.1-.1-.3-.2-.6-.3s-1.3-.6-1.5-.7c-.2-.1-.4-.1-.5.1-.1.2-.6.7-.7.9-.1.1-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.7-.1-.2 0-.4.1-.5.1-.1.2-.3.4-.4.1-.1.2-.2.2-.4.1-.1 0-.3 0-.4l-.6-1.4Z" />
    </svg>
  );
}

/** Subtle warm-gold tapping hand pointer with ripple circle on the right side of hero CTAs */
export function PointerHandIcon({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <span className="relative inline-flex items-center justify-center" aria-hidden="true">
      <span className="tap-ring absolute -top-0.5 left-0 h-4.5 w-4.5 rounded-full border border-white/60" />
      <svg viewBox="0 0 32 32" fill="none" className={`tap-bob relative ${className}`}>
        <path
          d="M11 6.5a2 2 0 0 1 4 0v7.1l1.1-.4a2 2 0 0 1 2.5.9l.4-.2a2 2 0 0 1 2.7 1l.4-.1a1.9 1.9 0 0 1 2.4 1.4l.8 3.6c.6 2.9-.2 6-2.4 7.7-1.6 1.2-3.7 1.8-6 1.7-3.4-.1-5.8-1.8-7.4-4.7l-3.3-5.8a1.9 1.9 0 0 1 .9-2.6c1-.5 2.2-.1 2.8.8l1.1 1.7V6.5Z"
          fill="#f2d68a"
          stroke="#d1aa50"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M15 13.6v2.6M18.6 14.1v2.6M21.7 14.9v2.4"
          stroke="#cfa54a"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
