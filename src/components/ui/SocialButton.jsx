import { cn } from '../../utils/cn.js';

export function SocialButton({ icon: Icon, label, href, className }) {
  const isExternal = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={cn(
        // transform/shadow animate; color/border are theme-driven and snap
        // instantly (see Button.jsx comment for why).
        'inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-pill)] border border-border-soft bg-surface text-text-secondary transition-[transform,box-shadow] duration-default ease-in-out hover:scale-[1.05] hover:border-border-strong hover:text-text hover:shadow-[var(--shadow-level-1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]',
        className
      )}
    >
      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}
