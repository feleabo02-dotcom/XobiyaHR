import type { ReactNode } from 'react';

export function ModuleSvgIcon({ id }: { id: string }): ReactNode {
  switch (id) {
    case 'employees':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <circle cx="19" cy="16" r="6" fill="#FE4E00" />
          <path d="M8 34c0-5.5 4.9-10 11-10s11 4.5 11 10v3H8v-3z" fill="#0F172A" />
          <circle cx="32" cy="18" r="4.5" fill="#0D9488" />
          <path d="M26 37v-3c0-3.8 2.8-7 6.5-7 3.7 0 6.5 3.2 6.5 7v3H26z" fill="#14B8A6" />
        </svg>
      );

    case 'recruitment':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="8" y="10" width="24" height="28" rx="5" fill="#E2E8F0" />
          <rect x="13" y="16" width="14" height="3" rx="1.5" fill="#64748B" />
          <rect x="13" y="22" width="10" height="3" rx="1.5" fill="#94A3B8" />
          <circle cx="33" cy="30" r="9" fill="#FE4E00" />
          <path d="M33 26v8M29 30h8" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );

    case 'attendance':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <circle cx="24" cy="24" r="16" fill="#0284C7" />
          <path d="M24 8a16 16 0 0 1 14.5 9.2L24 24V8z" fill="#FE4E00" />
          <circle cx="24" cy="24" r="11" fill="#0F172A" />
          <path d="M24 17v7l5 3" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'time-off':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="8" y="12" width="32" height="26" rx="5" fill="#F1F5F9" />
          <path d="M8 17c0-2.8 2.2-5 5-5h22c2.8 0 5 2.2 5 5v4H8v-4z" fill="#FE4E00" />
          <rect x="14" y="8" width="4" height="7" rx="2" fill="#0F172A" />
          <rect x="30" y="8" width="4" height="7" rx="2" fill="#0F172A" />
          <path d="M18 30l4 4 8-8" stroke="#0D9488" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case 'payroll':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="7" y="14" width="34" height="22" rx="4" fill="#0D9488" />
          <rect x="7" y="14" width="34" height="8" rx="4" fill="#0F172A" />
          <circle cx="24" cy="29" r="5" fill="#F59E0B" />
          <circle cx="34" cy="29" r="2.2" fill="#FFFFFF" fillOpacity="0.85" />
        </svg>
      );

    case 'performance':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="9" y="26" width="7" height="12" rx="2" fill="#7C3AED" />
          <rect x="20" y="19" width="7" height="19" rx="2" fill="#FE4E00" />
          <rect x="31" y="11" width="7" height="27" rx="2" fill="#F59E0B" />
        </svg>
      );

    case 'accounting':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <circle cx="17" cy="17" r="6" fill="#F59E0B" />
          <circle cx="31" cy="31" r="6" fill="#0D9488" />
          <path d="M13 35L35 13" stroke="#7C3AED" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    case 'invoicing':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path d="M12 8h18l8 8v24H12V8z" fill="#0284C7" />
          <path d="M30 8v8h8L30 8z" fill="#0F172A" fillOpacity="0.35" />
          <text x="24" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800" fontFamily="sans-serif">
            $
          </text>
        </svg>
      );

    case 'expenses':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path d="M11 9h26v30l-4.5-3-4.5 3-4-3-4 3-4.5-3-4.5 3V9z" fill="#FE4E00" />
          <rect x="17" y="16" width="14" height="3.2" rx="1.6" fill="#FFFFFF" />
          <rect x="17" y="23" width="10" height="3.2" rx="1.6" fill="#FFFFFF" fillOpacity="0.85" />
        </svg>
      );

    case 'financial-reports':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="9" y="9" width="13" height="13" rx="3.5" fill="#7C3AED" />
          <rect x="26" y="9" width="13" height="13" rx="3.5" fill="#FE4E00" />
          <rect x="9" y="26" width="13" height="13" rx="3.5" fill="#0284C7" />
          <rect x="26" y="26" width="13" height="13" rx="3.5" fill="#0D9488" />
        </svg>
      );

    case 'crm':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path d="M8 20l10-8 10 8-10 10-10-10z" fill="#0D9488" />
          <path d="M20 20l10-8 10 8-10 10-10-10z" fill="#7C3AED" fillOpacity="0.9" />
          <path d="M16 28l8 8 8-8-8-6-8 6z" fill="#FE4E00" />
        </svg>
      );

    case 'contacts':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="10" y="8" width="28" height="32" rx="5" fill="#0F172A" />
          <rect x="10" y="8" width="7" height="32" rx="3" fill="#FE4E00" />
          <circle cx="27" cy="20" r="4.5" fill="#F59E0B" />
          <path d="M20 33c0-3.5 3.1-6 7-6s7 2.5 7 6H20z" fill="#14B8A6" />
        </svg>
      );

    case 'sales':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path d="M10 34L20 22l7 6 11-14" stroke="#FE4E00" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="38" cy="14" r="4.5" fill="#0D9488" />
          <rect x="10" y="36" width="28" height="4" rx="2" fill="#0F172A" />
        </svg>
      );

    case 'customer-mgmt':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path
            d="M24 38s-13-7.8-13-17.2C11 15.6 15 12 19.6 12c2.6 0 4.4 1.3 4.4 2.8C24 13.3 25.8 12 28.4 12 33 12 37 15.6 37 20.8 37 30.2 24 38 24 38z"
            fill="#FE4E00"
          />
          <circle cx="31" cy="18" r="4" fill="#F59E0B" fillOpacity="0.85" />
        </svg>
      );

    case 'inventory':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <polygon points="24,7 39,15.5 24,24 9,15.5" fill="#F59E0B" />
          <polygon points="9,15.5 24,24 24,41 9,32.5" fill="#FE4E00" />
          <polygon points="39,15.5 24,24 24,41 39,32.5" fill="#7C3AED" />
        </svg>
      );

    case 'purchase':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="8" y="12" width="32" height="24" rx="4" fill="#7C3AED" />
          <rect x="8" y="12" width="32" height="9" rx="4" fill="#0D9488" />
          <rect x="13" y="27" width="12" height="3.5" rx="1.7" fill="#F59E0B" />
        </svg>
      );

    case 'manufacturing':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path d="M8 38V22l10-6v6l10-6v6l12-7v23H8z" fill="#0D9488" />
          <path d="M28 38V22l12-7v23H28z" fill="#FE4E00" />
          <rect x="13" y="28" width="5" height="6" rx="1" fill="#F59E0B" />
        </svg>
      );

    case 'logistics':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="7" y="14" width="22" height="17" rx="3" fill="#0284C7" />
          <path d="M29 19h8l4 6v6H29V19z" fill="#FE4E00" />
          <circle cx="15" cy="34" r="4" fill="#0F172A" />
          <circle cx="34" cy="34" r="4" fill="#0F172A" />
        </svg>
      );

    case 'assets':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="9" y="11" width="30" height="19" rx="3.5" fill="#0F172A" />
          <rect x="13" y="15" width="22" height="11" rx="1.5" fill="#0D9488" />
          <rect x="17" y="33" width="14" height="4" rx="2" fill="#FE4E00" />
        </svg>
      );

    case 'projects':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path d="M10 25l8 8 20-20" stroke="#0D9488" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M10 25l8 8" stroke="#7C3AED" strokeWidth="6" strokeLinecap="round" fill="none" />
        </svg>
      );

    case 'documents':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="16" y="8" width="20" height="26" rx="4" transform="rotate(8 26 21)" fill="#F59E0B" />
          <rect x="12" y="12" width="20" height="26" rx="4" transform="rotate(-6 22 25)" fill="#FE4E00" />
          <rect x="14" y="11" width="20" height="26" rx="4" fill="#0284C7" />
        </svg>
      );

    case 'calendar':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="9" y="11" width="14" height="26" rx="3" fill="#F59E0B" />
          <rect x="25" y="11" width="14" height="26" rx="3" fill="#0D9488" />
          <polygon points="13,24 19,20 19,28" fill="#FFFFFF" />
          <polygon points="35,24 29,20 29,28" fill="#FFFFFF" />
        </svg>
      );

    case 'chat':
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <path d="M10 23c0-7.7 6.3-13 14-13s14 5.3 14 13-6.3 13-14 13c-2.2 0-4.3-.5-6.2-1.3L10 38l2-6.5C10.7 29.1 10 26.2 10 23z" fill="#FE4E00" />
          <circle cx="19" cy="23" r="2.2" fill="#FFFFFF" />
          <circle cx="24" cy="23" r="2.2" fill="#FFFFFF" />
          <circle cx="29" cy="23" r="2.2" fill="#FFFFFF" />
        </svg>
      );

    case 'help-desk':
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-11 h-11" aria-hidden="true">
          <rect x="19" y="8" width="10" height="32" rx="3" fill="#0D9488" />
          <rect x="8" y="19" width="32" height="10" rx="3" fill="#0F172A" />
          <rect x="19" y="19" width="10" height="10" fill="#FE4E00" />
        </svg>
      );
  }
}
