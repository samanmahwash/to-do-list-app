import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Petal {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
}

const PetalShape = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2c2.5 3 2.5 6 0 9 2.5 1 5 0 7-3-1 4-3 6-7 6s-6-2-7-6c2 3 4.5 4 7 3-2.5-3-2.5-6 0-9z"
      fill="#F7B8C8"
      opacity={0.85}
    />
    <circle cx="12" cy="11" r="1.5" fill="#F29AA3" opacity={0.6} />
  </svg>
);

export function FallingPetals({ count = 14 }: { count?: number }) {
  const petals = useMemo<Petal[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 16,
        duration: 12 + Math.random() * 14,
        delay: Math.random() * 12,
        drift: (Math.random() - 0.5) * 120,
        opacity: 0.35 + Math.random() * 0.4,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden>
      {petals.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ left: `${p.left}%`, top: '-5%', opacity: p.opacity }}
          initial={{ y: -40, x: 0, rotate: 0 }}
          animate={{
            y: ['0vh', '110vh'],
            x: [0, p.drift, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <PetalShape size={p.size} />
        </motion.div>
      ))}
    </div>
  );
}
