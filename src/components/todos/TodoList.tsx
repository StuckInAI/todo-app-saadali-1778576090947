import { CheckCircle2, Circle, Trash2 } from 'lucide-react';
import type { Todo } from '@/types';
import styles from './TodoList.module.css';

type TodoListProps = {
  todos: Todo[];
  loading: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TodoList({ todos, loading, onToggle, onDelete }: TodoListProps) {
  if (loading) {
    return (
      <div className={styles.loading}>
        <p>Loading todos...</p>
      </div>
    );
  }

  if (todos.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No todos yet. Add one above!</p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {todos.map((todo) => (
        <div key={todo.id} className={styles.item}>
          <button
            className={styles.checkButton}
            onClick={() => onToggle(todo.id)}
            aria-label={todo.completed ? 'Mark as incomplete' : 'Mark as complete'}
          >
            {todo.completed ? (
              <CheckCircle2 size={24} className={styles.iconCompleted} />
            ) : (
              <Circle size={24} className={styles.iconIncomplete} />
            )}
          </button>
          
          <span className={todo.completed ? styles.textCompleted : styles.text}>
            {todo.text}
          </span>
          
          <button
            className={styles.deleteButton}
            onClick={() => onDelete(todo.id)}
            aria-label="Delete todo"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
    </div>
  );
}