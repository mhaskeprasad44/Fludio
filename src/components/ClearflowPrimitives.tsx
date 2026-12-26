import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

/**
 * SectionPill removed per clean minimal editorial preference (zero boxed section-title cards).
 */
export function SectionPill({
  label: _label,
  dark: _dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  return null;
}

interface PillActionLinkProps {
  href: string;
  label: string;
  variant?: 'dark' | 'light' | 'accent';
  external?: boolean;
  className?: string;
}

/**
 * Architectural rectangular CTA button with crisp rounded-[10px] outer frame
 * and rounded-[7px] arrow box (zero capsule pills or circular buttons).
 */
export function PillActionLink({
  href,
  label,
  variant = 'dark',
  external = false,
  className = '',
}: PillActionLinkProps) {
  const styles =
    variant === 'light'
      ? {
          wrap: 'bg-white text-[#101713] border border-[#dde3e6] hover:border-[#006876]',
          iconBox: 'bg-[#082633] text-white group-hover/cta:bg-[#006876]',
        }
      : variant === 'accent'
        ? {
            wrap: 'bg-[#006876] text-white hover:bg-[#082633]',
            iconBox: 'bg-white text-[#082633]',
          }
        : {
            wrap: 'bg-[#101713] text-white hover:bg-[#082633]',
            iconBox: 'bg-[#d9f0f4] text-[#082633] group-hover/cta:bg-white',
          };

  const inner = (
    <>
      <span className="text-[14px] font-semibold tracking-[-0.01em] whitespace-nowrap">
        {label}
      </span>
      <span
        className={`w-9 h-9 rounded-[7px] flex items-center justify-center transition-colors duration-200 ${styles.iconBox}`}
      >
        <ArrowUpRight
          className="w-4 h-4 transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </>
  );

  const classes = `group/cta inline-flex items-center justify-between gap-3 sm:gap-3.5 pl-4 sm:pl-5 pr-1.5 py-1.5 rounded-[10px] transition-colors max-w-full ${styles.wrap} ${className}`;

  if (external || href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

/**
 * Official 4-color Google "G" SVG mark for verified Google Reviews badges.
 */
export function GoogleLogoMark({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.57.38-2.29V6.61H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l4-3.1z"
      />
      <path
        fill="#EA4335"
        d="M12 4.76c1.76 0 3.34.61 4.59 1.79l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l4 3.1C6.23 6.87 8.88 4.76 12 4.76z"
      />
    </svg>
  );
}
