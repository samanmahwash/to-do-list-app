import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

export function FloatingActionButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      onClick={onClick}
      initial={{ scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-sakura-blossom to-sakura-rose text-white shadow-glass-lg lg:hidden"
      aria-label="Add new task"
    >
      <Plus size={26} />
    </motion.button>
  );
}
