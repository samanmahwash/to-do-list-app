import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cx } from '../../utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'soft';
type Size = 'sm' | 'md' | 'lg' | 'icon';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-sakura-blossom text-white shadow-petal hover:bg-sakura-blossom/90 hover:shadow-lg active:scale-[0.97]',
  secondary:
    'bg-sakura-rose/30 text-sakura-ink hover:bg-sakura-rose/45 active:scale-[0.97] dark:bg-night-blossom/20 dark:text-night-text dark:hover:bg-night-blossom/30',
  ghost:
    'text-sakura-ink hover:bg-sakura-pink/60 dark:text-night-text dark:hover:bg-white/5',
  danger:
    'bg-rose-500/90 text-white shadow-petal hover:bg-rose-500 active:scale-[0.97]',
  soft:
    'bg-white/60 text-sakura-ink border border-white/50 hover:bg-white/80 dark:bg-night-card/60 dark:text-night-text dark:border-white/10 dark:hover:bg-night-card/80',
};

const sizes: Record<Size, string> = {
  sm: 'text-sm px-3 py-1.5',
  md: 'text-sm px-4 py-2.5',
  lg: 'text-base px-6 py-3',
  icon: 'p-2.5',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => (
    <button
      ref={ref}
      className={cx('btn-base', variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
);
Button.displayName = 'Button';
