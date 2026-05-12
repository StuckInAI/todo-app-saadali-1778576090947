import { useEffect } from 'react';

type KeyboardShortcutsOptions = {
  onToggleHelp: () => void;
  onSignIn: () => void;
  onRefresh: () => void;
  onDeleteLast: () => void;
  enabled?: boolean;
};

export function useKeyboardShortcuts({
  onToggleHelp,
  onSignIn,
  onRefresh,
  onDeleteLast,
  enabled = true,
}: KeyboardShortcutsOptions) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input/textarea
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return;
      }

      // ? - Show keyboard shortcuts help
      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        onToggleHelp();
      }

      // Ctrl/Cmd + K - Sign in
      if (e.key === 'k' && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        onSignIn();
      }

      // Ctrl/Cmd + R - Refresh todos
      if (e.key === 'r' && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        onRefresh();
      }

      // Ctrl/Cmd + Backspace - Delete last todo
      if (e.key === 'Backspace' && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        onDeleteLast();
      }

      // N - Focus on new todo input
      if (e.key === 'n' && !e.ctrlKey && !e.metaKey && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        const input = document.querySelector('input[type="text"][placeholder*="todo"]') as HTMLInputElement;
        if (input) {
          input.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, onToggleHelp, onSignIn, onRefresh, onDeleteLast]);
}
