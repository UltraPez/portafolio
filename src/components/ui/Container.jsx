import { cn } from '../../utils/cn.js';

// Content width 1200px, padding 24/32/64px at mobile/tablet(md=768px)/desktop(xl=1280px)
// per doc 04 Grid System — Tailwind's default md/xl breakpoints line up exactly
// with doc 04's Tablet(768)/Desktop(1280) breakpoints, so no custom values needed here.
export function Container({ as: Tag = 'div', className, children, ...props }) {
  return (
    <Tag className={cn('mx-auto w-full max-w-[1200px] px-6 md:px-8 xl:px-16', className)} {...props}>
      {children}
    </Tag>
  );
}
