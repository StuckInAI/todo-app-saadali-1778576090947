import { useState } from 'react';
import { Plus } from 'lucide-react';
import styles from './TodoForm.module.css';

type TodoFormProps = {
  onAdd: (text: string) => Promise<void>;
};

export default function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    try {
      await onAdd(text.trim());
      setText('');
    } catch (error) {
      console.error('Failed to add todo:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.input}
        placeholder="Add a new todo..."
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