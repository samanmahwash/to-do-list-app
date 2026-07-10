import { AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Task } from '../../types';
import { Modal } from '../UI/Modal';
import { Button } from '../UI/Button';

interface DeleteModalProps {
  open: boolean;
  task: Task | null;
  onCancel: () => void;
  onConfirm: () => void;
}

export function DeleteModal({ open, task, onCancel, onConfirm }: DeleteModalProps) {
  return (
    <Modal open={open} onClose={onCancel} size="sm">
      <div className="flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 18 }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-100 text-rose-500 dark:bg-rose-500/20"
        >
          <AlertTriangle size={28} />
        </motion.div>
        <h2 className="mt-4 font-heading text-xl font-semibold">Delete this task?</h2>
        <p className="mt-2 text-sm text-sakura-muted dark:text-night-text/60">
          "{task?.title}" will be removed permanently. This action cannot be undone.
        </p>
        <div className="mt-6 flex w-full gap-3">
          <Button variant="soft" className="flex-1" onClick={onCancel}>Cancel</Button>
          <Button variant="danger" className="flex-1" onClick={onConfirm}>
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
}
