import { cn } from '../../utils/cn.js';

export function SectionTitle({ eyebrow, title, description, as: Heading = 'h2', className }) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {eyebrow && (
        <span className="text-caption font-medium uppercase tracking-[0.05em] text-primary">
          {eyebrow}
        </span>
      )}
      <Heading className="font-heading text-h2 font-semibold text-text">{title}</Heading>
      {description && <p className="max-w-[65ch] text-body text-text-secondary">{description}</p>}
    </div>
  );
}
