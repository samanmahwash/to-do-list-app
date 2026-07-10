import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import type { ToastVariant } from '../../types';
import { cx } from '../../utils';

const variantMeta: Record<ToastVariant, { icon: typeof CheckCircle2; class: string }> = {
  success: { icon: CheckCircle2, class: 'text-emerald-500' },
  error: { icon: XCircle, class: 'text-rose-500' },
  info: { icon: Info, class: 'text-sakura-blossom' },
};

export function ToastViewport() {
  const { toasts, dismiss } = useToast();
  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => {
          const meta = variantMeta[t.variant];
          const Icon = meta.icon;
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, x: 40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="glass pointer-events-auto flex items-center gap-3 rounded-2xl px-4 py-3 shadow-glass-lg max-w-sm"
            >
              <Icon className={cx('shrink-0', meta.class)} size={18} />
              <span className="text-sm font-medium">{t.message}</span>
              <button
                onClick={() => dismiss(t.id)}
                className="ml-2 text-sakura-muted hover:text-sakura-ink dark:hover:text-night-text"
                aria-label="Dismiss"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
