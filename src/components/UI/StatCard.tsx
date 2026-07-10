import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { cx } from '../../utils';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: number | string;
  accent?: string;
  delay?: number;
}

export function StatCard({ icon, label, value, accent = '#F29AA3', delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="glass rounded-3xl p-5 flex items-center gap-4"
    >
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
        style={{ backgroundColor: `${accent}26`, color: accent }}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-sakura-muted dark:text-night-text/60 truncate">{label}</p>
        <p className="font-heading text-2xl font-bold text-sakura-ink dark:text-night-text">{value}</p>
      </div>
    </motion.div>
  );
}

export function StatCardSkeleton() {
  return <div className={cx('glass rounded-3xl p-5 h-20 animate-soft-pulse')} />;
}
