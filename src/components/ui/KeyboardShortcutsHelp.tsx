import { X, Keyboard } from 'lucide-react';
import styles from './KeyboardShortcutsHelp.module.css';

type KeyboardShortcutsHelpProps = {
  onClose: () => void;
};

const shortcuts = [
  { key: '?', description: 'Show/hide this help' },
  { key: 'N', description: 'Focus on new todo input' },
  { key: 'Ctrl/⌘ + K', description: 'Open sign in modal' },
  { key: 'Ctrl/⌘ + R', description: 'Refresh todos' },
  { key: 'Ctrl/⌘ + ⌫', description: 'Delete last todo' },
];

export default function KeyboardShortcutsHelp({ onClose }: KeyboardShortcutsHelpProps) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          <X size={24} />
        </button>

        <div className={styles.header}>
          <Keyboard size={28} className={styles.icon} />
          <h2 className={styles.title}>Keyboard Shortcuts</h2>
        </div>

        <div className={styles.shortcuts}>
          {shortcuts.map((shortcut, index) => (
            <div key={index} className={styles.shortcut}>
              <kbd className={styles.key}>{shortcut.key}</kbd>
              <span className={styles.description}>{shortcut.description}</span>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <p>Press <kbd className={styles.inlineKey}>?</kbd> anytime to toggle this help</p>
        </div>
      </div>
    </div>
  );
}
