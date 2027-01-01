import { useId } from 'react';

/**
 * Refreshed luxury octagonal sapphire & champagne-gold geometric brand crest:
 * faceted crystal frame, crisp interlocking sapphire chevrons, and warm gold center diamond.
 */
export function HexBrandMark({ className = 'h-10 w-10' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const outerGradId = `crest-outer-${uid}`;
  const chevronGradId = `crest-chevron-${uid}`;
  const goldGradId = `crest-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={outerGradId} x1="12" y1="8" x2="88" y2="92" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#bae6fd" />
          <stop offset="46%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <linearGradient id={chevronGradId} x1="26" y1="24" x2="74" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#7dd3fc" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <linearGradient id={goldGradId} x1="36" y1="36" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#fbf0d8" />
          <stop offset="55%" stopColor="#e8c682" />
          <stop offset="100%" stopColor="#c69f58" />
        </linearGradient>
      </defs>

      {/* Outer dark sapphire medallion */}
      <circle
        cx="50"
        cy="50"
        r="46"
        fill="rgba(7, 13, 28, 0.9)"
        stroke="rgba(186,230,253,0.18)"
        strokeWidth="1.5"
      />

      {/* Crisp rounded octagonal sapphire frame */}
      <path
        d="M36 14h28l22 22v28L64 86H36L14 64V36l22-22Z"
        fill="#081226"
        stroke={`url(#${outerGradId})`}
        strokeWidth="3.8"
        strokeLinejoin="round"
      />

      {/* Subtle inner facet diamond */}
      <path
        d="M50 24 76 50 50 76 24 50 50 24Z"
        stroke="rgba(186,230,253,0.22)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Interlocking upper & lower architectural chevrons */}
      <path
        d="M34 45 50 29l16 16"
        stroke={`url(#${chevronGradId})`}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M34 55 50 71l16-16"
        stroke={`url(#${chevronGradId})`}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Warm champagne-gold center diamond jewel */}
      <path
        d="M50 42 58 50 50 58 42 50 50 42Z"
        fill={`url(#${goldGradId})`}
      />
    </svg>
  );
}

/** Filled Telegram paper-plane icon */
export function TelegramPlaneIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M21.9 4.6c.3-1.2-.8-2.2-1.9-1.7L2.6 10.1c-1.2.5-1.1 2.2.1 2.6l4.4 1.4 1.7 5.3c.3 1 1.6 1.2 2.2.4l2.5-2.9 4.6 3.4c.9.6 2.1.1 2.3-.9L21.9 4.6ZM8.8 13.5l8.7-5.6c.2-.1.4.2.2.3l-7.2 6.6-.3 3.1-1.4-4.4Z" />
    </svg>
  );
}

/** Clean WhatsApp chat-bubble & handset outline icon */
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

/** Subtle champagne-gold tapping hand pointer with ripple circle on hero CTAs */
export function PointerHandIcon({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <span className="relative inline-flex items-center justify-center" aria-hidden="true">
      <span className="tap-ring absolute -top-0.5 left-0 h-4.5 w-4.5 rounded-full border border-sky-100/65" />
      <svg viewBox="0 0 32 32" fill="none" className={`tap-bob relative ${className}`}>
        <path
          d="M11 6.5a2 2 0 0 1 4 0v7.1l1.1-.4a2 2 0 0 1 2.5.9l.4-.2a2 2 0 0 1 2.7 1l.4-.1a1.9 1.9 0 0 1 2.4 1.4l.8 3.6c.6 2.9-.2 6-2.4 7.7-1.6 1.2-3.7 1.8-6 1.7-3.4-.1-5.8-1.8-7.4-4.7l-3.3-5.8a1.9 1.9 0 0 1 .9-2.6c1-.5 2.2-.1 2.8.8l1.1 1.7V6.5Z"
          fill="#f2dc9b"
          stroke="#c9a259"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M15 13.6v2.6M18.6 14.1v2.6M21.7 14.9v2.4"
          stroke="#b89149"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
