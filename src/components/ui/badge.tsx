import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'default' | 'secondary' | 'outline' | 'destructive';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
}

const variants: Record<Variant, string> = {
  default: 'bg-[#FE4E00] text-white',
  secondary: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-200',
  outline: 'border border-slate-300 text-slate-600 dark:border-slate-600 dark:text-slate-300',
  destructive: 'bg-red-600 text-white',
};

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
