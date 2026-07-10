import { cx } from '../../utils';

interface ChipProps {
  label: string;
  color: string;
  active?: boolean;
  onClick?: () => void;
  count?: number;
  size?: 'sm' | 'md';
}

export function CategoryChip({ label, color, active, onClick, count, size = 'md' }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={cx(
        'inline-flex items-center gap-2 rounded-full border transition-all duration-200',
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm',
        active
          ? 'shadow-soft scale-[1.02]'
          : 'border-transparent hover:scale-[1.02]'
      )}
      style={{
        backgroundColor: active ? color : `${color}26`,
        borderColor: active ? color : `${color}40`,
        color: active ? '#fff' : color,
      }}
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ backgroundColor: active ? '#fff' : color }}
      />
      {label}
      {count !== undefined && (
        <span
          className={cx(
            'rounded-full px-1.5 text-[10px] font-semibold',
            active ? 'bg-white/30' : 'opacity-70'
          )}
        >
          {count}
        </span>
      )}
    </button>
  );
}
