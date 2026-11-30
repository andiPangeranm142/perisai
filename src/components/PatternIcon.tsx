import type { PatternId } from '../lib/types';

/** Accent color per detected pattern (used in triage results). */
export const PATTERN_STYLE: Record<PatternId, { color: string }> = {
  urgency: { color: '#f59e0b' },
  impersonation: { color: '#8b5cf6' },
  'suspicious-link': { color: '#2563eb' },
  'transfer-request': { color: '#059669' },
  'otp-request': { color: '#dc2626' },
  'prize-lottery': { color: '#d97706' },
  'too-good-offer': { color: '#0ea5e9' },
  threat: { color: '#ef4444' },
  'sensitive-data': { color: '#7c3aed' },
  'unverified-sender': { color: '#64748b' },
};

/** Accent + icon per pattern-library entry (library ids differ from PatternId). */
export const LIBRARY_STYLE: Record<
  string,
  { color: string; icon: PatternId }
> = {
  'fake-admin': { color: '#8b5cf6', icon: 'impersonation' },
  'otp-theft': { color: '#dc2626', icon: 'otp-request' },
  'prize-lottery': { color: '#d97706', icon: 'prize-lottery' },
  'task-job': { color: '#0ea5e9', icon: 'too-good-offer' },
  'fake-delivery': { color: '#2563eb', icon: 'suspicious-link' },
  'fake-investment': { color: '#059669', icon: 'transfer-request' },
  'account-threat': { color: '#ef4444', icon: 'threat' },
  'fake-support': { color: '#7c3aed', icon: 'sensitive-data' },
};

export function PatternIcon({ id }: { id: PatternId }) {
  const common = {
    viewBox: '0 0 24 24',
    width: 17,
    height: 17,
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };
  switch (id) {
    case 'urgency':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );
    case 'impersonation':
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
        </svg>
      );
    case 'suspicious-link':
      return (
        <svg {...common}>
          <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
          <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
        </svg>
      );
    case 'transfer-request':
      return (
        <svg {...common}>
          <rect x="2" y="6" width="20" height="12" rx="2" />
          <circle cx="12" cy="12" r="2.6" />
          <path d="M6 12h.01M18 12h.01" />
        </svg>
      );
    case 'otp-request':
      return (
        <svg {...common}>
          <circle cx="8" cy="15" r="4.5" />
          <path d="m11.2 11.8 8.3-8.3M15 5l2.5 2.5M18 2.5l2 2" />
        </svg>
      );
    case 'prize-lottery':
      return (
        <svg {...common}>
          <rect x="3" y="8" width="18" height="4" />
          <path d="M12 8v13M5 12v9h14v-9M12 8s-1.5-5-4.5-5S5 8 12 8Zm0 0s1.5-5 4.5-5S19 8 12 8Z" />
        </svg>
      );
    case 'too-good-offer':
      return (
        <svg {...common}>
          <path d="M12 2.5 15 8.5l6 .8-4.4 4.2 1 6.1L12 16.4l-5.6 3.2 1-6.1L3 9.3l6-.8 3-6Z" />
        </svg>
      );
    case 'threat':
      return (
        <svg {...common}>
          <path d="M12 3 2.5 20h19L12 3Z" />
          <path d="M12 10v4M12 17.5h.01" />
        </svg>
      );
    case 'sensitive-data':
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <circle cx="8.5" cy="11" r="2" />
          <path d="M5.5 16.5c.6-1.4 1.7-2 3-2s2.4.6 3 2M14.5 9.5H19M14.5 13H19" />
        </svg>
      );
    case 'unverified-sender':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.8M12 17h.01" />
        </svg>
      );
  }
}
