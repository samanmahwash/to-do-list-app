import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Button } from '../UI/Button';

export function EmptyState({ onAdd }: { onAdd: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center py-16 text-center"
    >
      <motion.div
        animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative"
      >
        <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
          <g>
            {[0, 72, 144, 216, 288].map((angle) => (
              <g key={angle} transform={`rotate(${angle} 80 80)`}>
                <ellipse cx="80" cy="48" rx="22" ry="30" fill="#F7B8C8" opacity="0.7" />
                <ellipse cx="80" cy="48" rx="14" ry="20" fill="#F29AA3" opacity="0.5" />
              </g>
            ))}
          </g>
          <circle cx="80" cy="80" r="10" fill="#FFD6C8" />
          <circle cx="80" cy="80" r="5" fill="#F29AA3" />
        </svg>
        <motion.span
          className="absolute -right-2 top-2 text-2xl"
          animate={{ y: [0, 30, 0], x: [0, 10, 0], opacity: [0.8, 0.3, 0.8] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          🌸
        </motion.span>
      </motion.div>

      <h2 className="mt-6 max-w-sm font-heading text-xl font-semibold text-balance">
        Your workspace is beautifully organized.
      </h2>
      <p className="mt-2 max-w-sm text-sm text-sakura-muted dark:text-night-text/60 text-balance">
        Add your first task to begin your day.
      </p>

      <Button size="lg" className="mt-6" onClick={onAdd}>
        <Plus size={20} /> Add Task
      </Button>
    </motion.div>
  );
}
