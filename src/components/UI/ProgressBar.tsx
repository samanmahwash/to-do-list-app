import { motion } from 'framer-motion';
import { cx } from '../../utils';

interface ProgressBarProps {
  value: number;
  className?: string;
  color?: string;
}

export function ProgressBar({ value, className, color }: ProgressBarProps) {
  return (
    <div className={cx('h-2 w-full rounded-full bg-sakura-pink/60 dark:bg-night-card overflow-hidden', className)}>
      <motion.div
        className="h-full rounded-full"
        style={{ background: color ?? 'linear-gradient(90deg,#F29AA3,#F7B8C8,#BFD8C1)' }}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      />
    </div>
  );
}
