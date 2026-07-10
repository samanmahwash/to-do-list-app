import { useEffect } from 'react';

interface ShortcutHandlers {
  onNewTask?: () => void;
  onFocusSearch?: () => void;
  onEscape?: () => void;
  onDeleteSelected?: () => void;
}

function isEditable(el: EventTarget | null): boolean {
  const e = el as HTMLElement | null;
  return !!e && (e.tagName === 'INPUT' || e.tagName === 'TEXTAREA' || e.isContentEditable);
}

export function useKeyboardShortcuts(handlers: ShortcutHandlers) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const ctrl = e.ctrlKey || e.metaKey;

      if (ctrl && e.key.toLowerCase() === 'n') {
        e.preventDefault();
        handlers.onNewTask?.();
        return;
      }
      if (ctrl && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        handlers.onFocusSearch?.();
        return;
      }
      if (e.key === 'Escape') {
        handlers.onEscape?.();
        return;
      }
      if ((e.key === 'Delete' || e.key === 'Backspace') && !isEditable(e.target)) {
        handlers.onDeleteSelected?.();
        return;
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlers]);
}
