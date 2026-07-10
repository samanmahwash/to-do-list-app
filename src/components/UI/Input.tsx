import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { cx } from '../../utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-sakura-ink dark:text-night-text">
          {label}
        </label>
      )}
      <input ref={ref} className={cx('input-base', error && 'border-rose-400', className)} {...props} />
      {error && <p className="text-xs text-rose-500">{error}</p>}
    </div>
  )
);
Input.displayName = 'Input';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, className, ...props }, ref) => (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-sakura-ink dark:text-night-text">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        rows={3}
        className={cx('input-base resize-none', className)}
        {...props}
      />
    </div>
  )
);
Textarea.displayName = 'Textarea';

interface SelectProps extends InputHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, className, children, ...props }, ref) => (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-sakura-ink dark:text-night-text">
          {label}
        </label>
      )}
      <select ref={ref} className={cx('input-base cursor-pointer', className)} {...props}>
        {children}
      </select>
    </div>
  )
);
Select.displayName = 'Select';
