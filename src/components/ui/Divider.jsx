import { cn } from '../../utils/cn.js';

export function Divider({ className, ...props }) {
  return <hr className={cn('m-0 w-full border-t border-border-soft', className)} {...props} />;
}
