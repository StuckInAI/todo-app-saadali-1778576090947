import { useState, useRef, useEffect } from 'react';
import { Plus } from 'lucide-react';
import styles from './TodoForm.module.css';

type TodoFormProps = {
  onAdd: (text: string) => Promise<void>;
};

export default function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    try {
      await onAdd(text.trim());
      setText('');
      inputRef.current?.focus();
    } catch (error) {
      console.error('Failed to add todo:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className={styles.input}
        placeholder="Add a new todo... (press N to focus)"
        value={text}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
        disabled={loading}
      />
      <button
        type="submit"
        className={styles.button}
        disabled={loading || !text.trim()}
      >
        <Plus size={20} />
        Add
      </button>
    </form>
  );
}
