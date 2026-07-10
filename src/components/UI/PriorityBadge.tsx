import type { Priority } from '../../types';
import { PRIORITY_META } from '../../constants';
import { cx } from '../../utils';

export function PriorityBadge({ priority, size = 'md' }: { priority: Priority; size?: 'sm' | 'md' }) {
  const meta = PRIORITY_META[priority];
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        meta.bg,
        meta.text,
        size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs'
      )}
    >
      <span className={cx('h-1.5 w-1.5 rounded-full', meta.dot)} />
      {meta.label}
    </span>
  );
}
